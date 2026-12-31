// ==UserScript==
// @name           (Markdown Viewer) Table Sorting
// @description    Add clickable column sorting to Markdown Viewer tables
// @version        2026.12.31.18.37
// @author         MetalTxus
// @namespace      https://github.com/jesuscc1993

// @match          *://*/*.md
// @run-at         document-idle
// @grant          none

// @icon           https://github.githubassets.com/favicons/favicon-dark.png
// ==/UserScript==

(() => {
  'use strict';

  const SIZE_UNITS = {
    b: 0,
    kb: 1,
    mb: 2,
    gb: 3,
    tb: 4,
  };

  const sortTable = (table) => {
    if (table.dataset.sortable === 'true') {
      return;
    }

    const headers = table.querySelectorAll('thead th');

    if (!headers.length) {
      return;
    }

    table.dataset.sortable = 'true';

    headers.forEach((header, column) => {
      header.style.cursor = 'pointer';
      header.title = 'Click to sort';

      header.addEventListener('click', () => {
        const tbody = table.tBodies[0];

        if (!tbody) {
          return;
        }

        const ascending = header.dataset.sortDirection !== 'asc';

        headers.forEach((item) => {
          delete item.dataset.sortDirection;
          item.textContent = item.textContent.replace(/ [↑↓]$/, '');
        });

        header.dataset.sortDirection = ascending ? 'asc' : 'desc';

        const rows = Array.from(tbody.rows);
        const getValue = (row) => row.cells[column]?.innerText.trim() ?? '';

        rows.sort((a, b) => {
          const x = getValue(a);
          const y = getValue(b);

          const xEmpty = x === '' || x.toUpperCase() === 'N/A';
          const yEmpty = y === '' || y.toUpperCase() === 'N/A';

          if (xEmpty || yEmpty) {
            return xEmpty === yEmpty ? 0 : xEmpty ? 1 : -1;
          }

          const nx = parseSize(x) ?? parseNumber(x);
          const ny = parseSize(y) ?? parseNumber(y);

          let result;

          if (nx !== null && ny !== null) {
            result = nx - ny;
          } else {
            result = x.localeCompare(y, undefined, {
              numeric: true,
              sensitivity: 'base',
            });
          }

          return ascending ? result : -result;
        });

        rows.forEach((row) => tbody.appendChild(row));
        header.textContent += ascending ? ' ↑' : ' ↓';
      });
    });
  };

  const parseSize = (value) => {
    const match = value.match(/^([\d,.]+)\s*(B|KB|MB|GB|TB)$/i);
    if (!match) {
      return null;
    }

    return (
      Number(match[1].replace(/,/g, '')) *
      1024 ** SIZE_UNITS[match[2].toLowerCase()]
    );
  };

  const parseNumber = (value) => {
    const number = Number(value.replace(/,/g, ''));
    return Number.isFinite(number) ? number : null;
  };

  const scan = () => {
    document.querySelectorAll('table').forEach(sortTable);
  };

  scan();

  new MutationObserver(scan).observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
