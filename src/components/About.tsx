export default function About() {
  return (
    <section className="wrap space" id="about">
      <img
        loading="lazy"
        src="/IMG_6213.HEIC_compressed.JPEG"
        alt="Krystian Kłopocki"
      />
      <div>
        <div className="tag">O mnie</div>
        <h2>Krystian Kłopocki</h2>
        <p>
          Prowadzę DigiUp IT Consulting & Solutions. Od ponad 15 lat pracuję
          z systemami ERP i pomagam firmom dopasować oprogramowanie do pracy na produkcji.
        </p>
        <p>
          Pracę zaczynam od rozmowy z ludźmi, którzy na co dzień obsługują
          proces. Wspólnie ustalamy, gdzie wystarczy prosta integracja, a gdzie
          warto przetestować AI.
        </p>
      </div>
    </section>
  );
}
