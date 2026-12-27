// ==UserScript==
// @name           nyaa.si - Sorting improvements
// @description    Keeps selected sorting when submitting again and applies a default sorting if none is selected.
// @version        2026.12.27.22.29
// @author         MetalTxus
// @namespace      https://github.com/jesuscc1993

// @icon           https://i.imgur.com/pCACtmi.png
// @match          https://nyaa.si/*
// ==/UserScript==

const SORTING = 'seeders';
const ORDER = 'desc';

(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const sorting = params.get('s') || SORTING;
  const order = params.get('o') || ORDER;

  const applyDefaultSorting = () => {
    if (location.pathname !== '/' || (params.has('s') && params.has('o'))) {
      return;
    }

    params.set('s', sorting);
    params.set('o', order);

    location.replace(`${location.pathname}?${params}`);
  };

  const interceptSubmit = () => {
    document.addEventListener(
      'submit',
      (event) => {
        if (!event.target.matches('.navbar-form')) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        const url = new URL(location.href);

        const formData = new FormData(event.target);
        for (const [key, value] of formData.entries()) {
          url.searchParams.set(key, value);
        }

        url.searchParams.set('s', sorting);
        url.searchParams.set('o', order);

        location.href = url;
      },
      true,
    );
  };

  const initialize = () => {
    applyDefaultSorting();
    interceptSubmit();
  };

  initialize();
})();
