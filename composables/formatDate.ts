export function formatDate(dateString: string) : string {
  return new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium' })
    .format(new Date(dateString));
};
