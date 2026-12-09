// ==UserScript==
// @name           AllKeyShop - Discount Colorizer
// @description    Colorizes discounts based on their percentage.
// @version        2026.12.09.17.08
// @author         MetalTxus

// @icon           https://www.allkeyshop.com/blog/wp-content/themes/aks-theme/assets/image/favicon-32x32.png
// @match          https://www.allkeyshop.com/blog/list/*
// ==/UserScript==

/* globals jQuery */

(() => {
  'use strict';

  jQuery('.akswl-bevel--discount').each((_, e) => {
    const discount = parseInt(jQuery(e).text(), 10);

    const color =
      discount <= -66
        ? 'green'
        : discount <= -50
          ? 'yellow'
          : discount <= -33
            ? 'red'
            : undefined;

    if (color) jQuery(e).addClass(`${color}`);
  });

  jQuery('head').append(`
    <style>
      .green { --akswl-l2: var(--color-green); }
      .yellow { --akswl-l2: var(--color-yellow); }
      .red { --akswl-l2: var(--color-red); }
    </style>
  `);
})();
