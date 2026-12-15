const methods = ["Venmo", "AfterPay", "Klarna", "Affirm"];

export function PaymentStrip() {
  return (
    <section className="mt-20 bg-beige py-12 text-center">
      <h2 className="font-serif text-3xl">Formas de pagamento</h2>
      <p className="mt-2 text-sm">We accept Venmo · Parcele em 4x</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-3 px-4">
        {methods.map((m) => (
          <li key={m} className="border border-ink/30 bg-cream px-5 py-2 text-sm tracking-wide">{m}</li>
        ))}
      </ul>
    </section>
  );
}
