// Debounce function for delayed API calls
export function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Format date to Czech locale
export function formatDate(date) {
  return new Date(date).toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

// Format date with time
export function formatDateTime(date) {
  return new Date(date).toLocaleString('cs-CZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Copy text to clipboard
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      return true;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

// Calculate progress statistics
export function calculateLocalProgress(items, checklistData) {
  let total = 0;
  checklistData.forEach(section => {
    section.subsections.forEach(sub => {
      total += sub.items.length;
    });
  });

  let ok = 0, problem = 0, na = 0;
  Object.values(items).forEach(item => {
    if (item.status === 'OK') ok++;
    else if (item.status === 'PROBLEM') problem++;
    else if (item.status === 'NA') na++;
  });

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
