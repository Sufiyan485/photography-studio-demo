const paths = {
  play:'M6 4 20 12 6 20Z',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6M10 7v6',
  unzoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6',
  wedding:'M20.8 4.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.52 5.52 0 0 0-7.8 7.8L12 21l8.8-8.4a5.52 5.52 0 0 0 0-7.8Z',
  nightclub:'M9 17V5l12-3v12M9 9l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Zm12-3a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
  birthday:'M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M2 20h20M3 14q2 3 4.5 0 2 3 4.5 0 2 3 4.5 0 2 3 4.5 0M7 10V7m5 3V7m5 3V7M7 4V3m5 1V2m5 2V3',
  portfolio:'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm-8 8c.5-5 9.5-5 10 0',
  baby:'M12 3c4.6 0 8 3.3 8.5 7 2.6 1 2.6 4 0 5-2.5 8.5-14.5 8.5-17 0-2.6-1-2.6-4 0-5 .5-4 4-7 8.5-7Zm0 0c-4 3 2 6 2 2M9 12v.4m6-.4v.4m-5 3q2 2 4 0',
  event:'M3 8V6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V8Zm4-6v4m10-4v4M3 9h18M9 15l2 2 4-4',
  arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7', up:'M5 19 19 5M6 5h13v13',
  menu:'M3 7h18M3 16h18',close:'M5 5l14 14M5 19 19 5',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  expand:'M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6',
  check:'M4 12l5 5L20 6', plus:'M12 4v16M4 12h16',
  instagram:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm1-5h.4',
  mail:'M3 5h18v14H3zM3 6l9 7 9-7',
  chat:'M21.6 11.8A9.6 9.6 0 0 1 7.4 20.2L2 21.7l1.5-5.2a9.6 9.6 0 1 1 18.1-4.7Z'
}
export function icon(key){
  const receiver = key==='chat' ? '<path stroke="none" fill="currentColor" d="M8 6.8q.8-.3 1.1.5l1 2.3q.2.4-.3 1l-.7.9q1 2.3 3.9 3.3l1.1-1.4q.3-.4.9-.2l2.2 1q.5.3.3 1.1c-.4 2.4-3 2.5-4.9 1.7-3.1-1.3-5.7-4-6.2-6.5-.4-1.8.5-3.4 1.6-3.7Z"/>' : ''
  return `<svg aria-hidden="true" class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/>${receiver}</svg>`
}

