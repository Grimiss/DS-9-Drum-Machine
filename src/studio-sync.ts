/** Mirror the existing Studio clock control rather than creating a second clock. */
export function studioSyncState(host?: Pick<HTMLButtonElement,"disabled"|"getAttribute"> | null){
  return {
    active:host?.getAttribute("aria-pressed")==="true",
    available:!!host&&!host.disabled,
    connected:!!host,
  };
}
