import express from 'express';
import { prisma } from '../lib/prisma.js';
import { auth } from '../middleware/auth.js';
import { checklistData, getTotalItems } from '../lib/checklist-data.js';

const router = express.Router();

// Get all inspections for user
router.get('/', auth, async (req, res) => {
  try {
    const inspections = await prisma.inspection.findMany({
      where: { userId: req.userId },
      orderBy: { updatedAt: 'desc' },
      include: { items: true }
    });

    const result = inspections.map(i => ({
      id: i.id,
      carName: i.carName,
      vin: i.vin,
      notes: i.notes,
      createdAt: i.createdAt,
      updatedAt: i.updatedAt,
      progress: calculateProgress(i.items)
    }));

    res.json(result);
  } catch (error) {
    console.error('Get inspections error:', error);
    res.status(500).json({ error: 'Failed to fetch inspections' });
  }
});

// Create new inspection
router.post('/', auth, async (req, res) => {
  try {
    const { carName, vin } = req.body;

    if (!carName) {
      return res.status(400).json({ error: 'Car name is required' });
    }

    const inspection = await prisma.inspection.create({
      data: {
        userId: req.userId,
        carName,
        vin: vin || null
      }
    });

    res.status(201).json({
      id: inspection.id,
      carName: inspection.carName,
      vin: inspection.vin,
      notes: inspection.notes,
      createdAt: inspection.createdAt,
      updatedAt: inspection.updatedAt,
      items: {},
      progress: calculateProgress([])
    });
  } catch (error) {
    console.error('Create inspection error:', error);
    res.status(500).json({ error: 'Failed to create inspection' });
  }
});

// Get single inspection
router.get('/:id', auth, async (req, res) => {
  try {
    const inspection = await prisma.inspection.findFirst({
      where: { id: req.params.id, userId: req.userId },
      include: { items: true }
    });

    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found' });
    }

    // Convert items array to keyed object
    const itemsMap = {};
    inspection.items.forEach(item => {
      const key = `${item.sectionId}-${item.subsectionId}-${item.itemIndex}`;
      itemsMap[key] = { status: item.status, note: item.note };
    });

    res.json({
      id: inspection.id,
      carName: inspection.carName,
      vin: inspection.vin,
      notes: inspection.notes,
      createdAt: inspection.createdAt,
      updatedAt: inspection.updatedAt,
      items: itemsMap,
      progress: calculateProgress(inspection.items)
    });
  } catch (error) {
    console.error('Get inspection error:', error);
    res.status(500).json({ error: 'Failed to fetch inspection' });
  }
});

// Update inspection metadata
router.patch('/:id', auth, async (req, res) => {
  try {
    const { carName, vin, notes } = req.body;

    // Verify ownership
    const existing = await prisma.inspection.findFirst({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!existing) {
      return res.status(404).json({ error: 'Inspection not found' });
    }

    const inspection = await prisma.inspection.update({
      where: { id: req.params.id },
      data: {
        ...(carName !== undefined && { carName }),
        ...(vin !== undefined && { vin }),
        ...(notes !== undefined && { notes })
      },
      include: { items: true }
    });

    res.json({
      id: inspection.id,
      carName: inspection.carName,
      vin: inspection.vin,
      notes: inspection.notes,
      createdAt: inspection.createdAt,
      updatedAt: inspection.updatedAt,
      progress: calculateProgress(inspection.items)
    });
  } catch (error) {
    console.error('Update inspection error:', error);
    res.status(500).json({ error: 'Failed to update inspection' });
  }
});

// Bulk update items
router.patch('/:id/items', auth, async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    // Verify ownership
    const inspection = await prisma.inspection.findFirst({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found' });
    }

    // Upsert each item
    const operations = items.map(item =>
      prisma.inspectionItem.upsert({
        where: {
          inspectionId_sectionId_subsectionId_itemIndex: {
            inspectionId: req.params.id,
            sectionId: item.sectionId,
            subsectionId: item.subsectionId,
            itemIndex: item.itemIndex
          }
        },
        update: {
          status: item.status,
          note: item.note || null
        },
        create: {
          inspectionId: req.params.id,
          sectionId: item.sectionId,
          subsectionId: item.subsectionId,
          itemIndex: item.itemIndex,
          status: item.status,
          note: item.note || null
        }
      })
    );

    await prisma.$transaction(operations);

    // Update inspection timestamp
    await prisma.inspection.update({
      where: { id: req.params.id },
      data: { updatedAt: new Date() }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Update items error:', error);
    res.status(500).json({ error: 'Failed to update items' });
  }
});

// Delete inspection
router.delete('/:id', auth, async (req, res) => {
  try {
    const result = await prisma.inspection.deleteMany({
      where: { id: req.params.id, userId: req.userId }
    });

    if (result.count === 0) {
      return res.status(404).json({ error: 'Inspection not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Delete inspection error:', error);
    res.status(500).json({ error: 'Failed to delete inspection' });
  }
});

// Export inspection as text
router.get('/:id/export', auth, async (req, res) => {
  try {
    const inspection = await prisma.inspection.findFirst({
      where: { id: req.params.id, userId: req.userId },
      include: { items: true }
    });

    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found' });
    }

    const progress = calculateProgress(inspection.items);
    const problems = inspection.items
      .filter(i => i.status === 'PROBLEM')
      .map(i => {
        const section = checklistData[i.sectionId];
        const sub = section?.subsections[i.subsectionId];
        return {
          section: section?.title || 'Unknown',
          subsection: sub?.title || 'Unknown',
          item: sub?.items[i.itemIndex] || 'Unknown',
          note: i.note
        };
      });

    const date = new Date(inspection.updatedAt).toLocaleDateString('cs-CZ');

    let text = `SEAT Tarraco Checklist\n`;
    text += `========================\n\n`;
    text += `Auto: ${inspection.carName}\n`;
    if (inspection.vin) text += `VIN: ${inspection.vin}\n`;
    text += `Datum: ${date}\n\n`;
    text += `Skóre: ${progress.score}%\n`;
    text += `OK: ${progress.ok} | Problémy: ${progress.problem} | N/A: ${progress.na}\n`;
    text += `Zkontrolováno: ${progress.checked}/${progress.total}\n\n`;

    if (problems.length > 0) {
      text += `PROBLÉMY:\n`;
      text += `---------\n`;
      problems.forEach(p => {
        text += `\n${p.section} > ${p.subsection}:\n`;
        text += `  - ${p.item}\n`;
        if (p.note) text += `    Poznámka: ${p.note}\n`;
      });
    } else {
      text += `Žádné problémy nebyly nalezeny.\n`;
    }

    if (inspection.notes) {
      text += `\nOBECNÉ POZNÁMKY:\n`;
      text += `----------------\n`;
      text += inspection.notes + '\n';
    }

    res.type('text/plain; charset=utf-8').send(text);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export inspection' });
  }
});

// Get checklist structure
router.get('/checklist/structure', auth, async (req, res) => {
  res.json(checklistData);
});

function calculateProgress(items) {
  const total = getTotalItems();
  const ok = items.filter(i => i.status === 'OK').length;
  const problem = items.filter(i => i.status === 'PROBLEM').length;
  const na = items.filter(i => i.status === 'NA').length;
  const evaluated = ok + problem;

  return {
    total,
    checked: ok + problem + na,
    ok,
    problem,
    na,
    score: evaluated > 0 ? Math.round((ok / evaluated) * 100) : 0
  };
}

export default router;
