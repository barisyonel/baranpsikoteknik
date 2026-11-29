/** İç doğrulama notu: yalnızca geliştirme ortamında görünür, yayında hiç render edilmez. */
export function VerificationNote({ note }: { note?: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <p className="mt-3 rounded-2xl border border-dashed border-primary-green/30 bg-sage/60 px-4 py-3 text-sm text-secondary">
      <span className="font-semibold text-primary-green">Doğrulama gerekli: </span>
      {note ??
        "Bu bilgi yayın öncesinde işletme tarafından doğrulanmalıdır."}
    </p>
  );
}
