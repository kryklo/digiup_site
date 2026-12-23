export default function Cases() {
  return (
    <section className="wrap space" id="cases">
      <div className="tag">Realizacje i osiągnięcia</div>
      <h2>Efekty wdrożeń</h2>
      <div className="cards">
        <article>
          <div className="tag">Produkcja · System ważeń</div>
          <h3>Od wagi na linii do systemu ERP</h3>
          <p>
            Rozwijam aplikację do obsługi ważeń na linii produkcyjnej, wydruku
            etykiet i synchronizacji danych z ERP. W teście po optymalizacji
            czas wykonania zapytania spadł z 3,35 s do 0,20 s. Porównanie 284
            ważeń potwierdziło zgodność wszystkich wyników.
          </p>
        </article>
        <article>
          <div className="tag">Opakowania · PPWR</div>
          <h3>Kompletność danych o opakowaniach</h3>
          <p>
            Aplikacja pokazuje, które warianty pakowania wymagają uzupełnienia.
            Zmiana składu cofa zatwierdzenie, dzięki czemu zespół wie, co
            sprawdzić ponownie. Deklaracje można wydrukować po polsku lub
            angielsku.
          </p>
        </article>
        <article>
          <div className="tag">E-commerce · 2 tygodnie</div>
          <h3>80% mniej pracy ręcznej</h3>
          <p>
            W sklepie internetowym zespół ręcznie przepisywał zamówienia.
            Połączyłem sklep z ERP. Teraz system automatycznie importuje
            zamówienia i sprawdza poprawność danych.
          </p>
        </article>
        <article>
          <div className="tag">Produkcja · MS SQL i Oracle</div>
          <h3>Raporty w czasie rzeczywistym</h3>
          <p>
            Zespół produkcji widzi aktualne dane z dwóch baz na jednym ekranie.
            System automatycznie rozsyła też raporty w formatach PDF i Excel.
          </p>
        </article>
      </div>
    </section>
  );
}
