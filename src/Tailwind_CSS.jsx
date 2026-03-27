import { useState } from 'react';

export default function TailwindCSS() {
  const [activeTab, setActiveTab] = useState(1);
  const [selectedBreakpoint, setSelectedBreakpoint] = useState('md');

  const s = {
    container: {
      background: '#f0f2f5',
      minHeight: '100vh',
      padding: '40px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    header: {
      maxWidth: '1000px',
      margin: '0 auto 40px',
      textAlign: 'center'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#1a1a1a',
      marginBottom: '12px'
    },
    subtitle: {
      fontSize: '16px',
      color: '#666',
      marginBottom: '0'
    },
    tabContainer: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    tabs: {
      display: 'flex',
      gap: '12px',
      marginBottom: '20px',
      borderBottom: '2px solid #ddd',
      paddingBottom: '12px',
      flexWrap: 'wrap'
    },
    tabButton: {
      background: 'none',
      border: 'none',
      padding: '12px 20px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      color: '#666',
      borderBottom: '3px solid transparent',
      transition: 'all 0.2s'
    },
    tabButtonActive: {
      color: '#0d6efd',
      borderBottomColor: '#0d6efd'
    },
    content: {
      background: 'white',
      borderRadius: '12px',
      padding: '40px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
    },
    codeBlock: {
      background: '#f5f5f5',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginTop: '16px',
      fontSize: '13px',
      fontFamily: 'Courier, monospace',
      color: '#333',
      overflowX: 'auto',
      maxHeight: '300px',
      overflow: 'auto'
    },
    demo: {
      marginTop: '24px',
      padding: '20px',
      background: '#f9f9f9',
      borderRadius: '8px',
      border: '1px solid #e0e0e0'
    },
    demoTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '16px'
    },
    description: {
      fontSize: '14px',
      lineHeight: '1.6',
      color: '#555',
      marginTop: '12px'
    },
    comparison: {
      marginTop: '20px',
      padding: '16px',
      background: '#e8f5e9',
      borderRadius: '6px',
      borderLeft: '4px solid #198754'
    },
    button: {
      background: '#0d6efd',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '6px',
      cursor: 'pointer',
      marginRight: '8px',
      marginBottom: '8px',
      transition: 'all 0.2s',
      fontSize: '14px'
    },
    row: {
      display: 'flex',
      gap: '12px',
      marginBottom: '12px',
      flexWrap: 'wrap'
    },
    card: {
      background: 'white',
      borderRadius: '8px',
      padding: '16px',
      border: '1px solid #e0e0e0',
      marginBottom: '12px'
    },
    select: {
      padding: '6px 12px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      fontSize: '13px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={s.container}>
      <div style={s.header}>
        <h1 style={s.title}>Tailwind CSS — Utility-first Framework</h1>
        <p style={s.subtitle}>
          Szybkie stylowanie bez pisania CSS — wszystko z predefiniowanych klas
        </p>
      </div>

      <div style={s.tabContainer}>
        <div style={s.tabs}>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 1 ? s.tabButtonActive : {})
            }}
            onClick={() => setActiveTab(1)}
          >
            (1) Utility-first
          </button>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 2 ? s.tabButtonActive : {})
            }}
            onClick={() => setActiveTab(2)}
          >
            (2) Responsywność
          </button>
          <button
            style={{
              ...s.tabButton,
              ...(activeTab === 3 ? s.tabButtonActive : {})
            }}
            onClick={() => setActiveTab(3)}
          >
            (3) Budowanie komponentów
          </button>
        </div>

        <div style={s.content}>
          {activeTab === 1 && (
            <div>
              <h2>Utility-first: każda klasa = jeden property CSS</h2>
              <p style={s.description}>
                Zamiast definiować komponenty, otrzymujesz setki małych, jedno-celowych klas.
                Każda klasa zmienia dokładnie jedno — jeden property CSS.
              </p>

              <div style={s.demo}>
                <div style={s.demoTitle}>DEMO: Porównanie stylów</div>

                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>
                    ❌ CSS Modules / CSS-in-JS
                  </p>
                  <div style={{
                    background: '#fff3cd',
                    padding: '12px 16px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#333',
                    fontFamily: 'monospace'
                  }}>
                    &lt;button className=&#123;styles.button&#125;&gt;Kliknij&lt;/button&gt;
                    <div style={{ marginTop: '8px', color: '#666' }}>
                      Musisz przeglądać CSS, aby zobaczyć style
                    </div>
                  </div>
                </div>

                <div>
                  <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>
                    ✓ Tailwind (Utility-first)
                  </p>
                  <div style={{
                    background: '#d4edda',
                    padding: '12px 16px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: '#333',
                    fontFamily: 'monospace',
                    wordBreak: 'break-word'
                  }}>
                    &lt;button className=&quot;bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700&quot;&gt;Kliknij&lt;/button&gt;
                    <div style={{ marginTop: '8px', color: '#2e7d32' }}>
                      Wszystkie style widoczne w HTML'u!
                    </div>
                  </div>
                </div>
              </div>

              <h3 style={{ marginTop: '24px' }}>Najważniejsze grupy klas</h3>

              <div style={s.card}>
                <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Display & Flex:</p>
                <ul style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                  <li><code>flex</code> — flex container</li>
                  <li><code>flex-col</code> — kierunek pionowy</li>
                  <li><code>items-center</code> — wysrodkowanie pionowe</li>
                  <li><code>justify-center</code> — wysrodkowanie poziome</li>
                </ul>
              </div>

              <div style={s.card}>
                <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Spacing (padding, margin):</p>
                <ul style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                  <li><code>p-4</code> — padding 1rem na wszystkie strony</li>
                  <li><code>px-4</code> — padding lewy/prawy</li>
                  <li><code>m-2</code> — margin</li>
                  <li><code>mx-auto</code> — margin auto (centrowanie!)</li>
                </ul>
              </div>

              <div style={s.card}>
                <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Colors:</p>
                <ul style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                  <li><code>bg-blue-600</code> — tło niebieskie</li>
                  <li><code>text-white</code> — tekst biały</li>
                  <li><code>border-red-500</code> — obwódka czerwona</li>
                </ul>
              </div>

              <div style={s.comparison}>
                <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Zalety Tailwind:</div>
                <ul style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                  <li>✓ Szybkość — nie otwierasz CSS</li>
                  <li>✓ Spójność — wszystkie wartości z palety</li>
                  <li>✓ Brak martwego kodu — CSS zawiera tylko użyte klasy</li>
                  <li>✓ Łatwe prototypowanie</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div>
              <h2>Responsywność: breakpointy i pseudo-stany</h2>
              <p style={s.description}>
                Tailwind ma wbudowane breakpointy. Użyj prefiksu (sm:, md:, lg:), aby zmienić styl na danym rozmiarze.
              </p>

              <div style={s.demo}>
                <div style={s.demoTitle}>DEMO: Breakpointy Tailwind</div>

                <div style={{ marginBottom: '16px' }}>
                  <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>
                    Wybierz breakpoint:
                  </p>
                  <select
                    style={s.select}
                    value={selectedBreakpoint}
                    onChange={(e) => setSelectedBreakpoint(e.target.value)}
                  >
                    <option value="default">Default (mobile-first, &lt;640px)</option>
                    <option value="sm">sm: 640px</option>
                    <option value="md">md: 768px</option>
                    <option value="lg">lg: 1024px</option>
                    <option value="xl">xl: 1280px</option>
                  </select>
                </div>

                <div style={{
                  background: '#f0f2f5',
                  padding: '20px',
                  borderRadius: '6px',
                  marginBottom: '16px'
                }}>
                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '12px' }}>
                    Siatka CSS (zmienia się przy każdym breakpoincie):
                  </p>

                  {selectedBreakpoint === 'default' && (
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                        <div style={{ background: '#0d6efd', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          1 kolumna
                        </div>
                        <div style={{ background: '#0d6efd', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          1 kolumna
                        </div>
                        <div style={{ background: '#0d6efd', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          1 kolumna
                        </div>
                      </div>
                      <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                        grid-cols-1 (mobile)
                      </p>
                    </div>
                  )}

                  {selectedBreakpoint === 'sm' && (
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <div style={{ background: '#198754', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          Kol. 1
                        </div>
                        <div style={{ background: '#198754', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          Kol. 2
                        </div>
                        <div style={{ background: '#198754', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          Kol. 1
                        </div>
                        <div style={{ background: '#198754', color: 'white', padding: '12px', borderRadius: '4px' }}>
                          Kol. 2
                        </div>
                      </div>
                      <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                        sm:grid-cols-2 (640px+)
                      </p>
                    </div>
                  )}

                  {(selectedBreakpoint === 'md' || selectedBreakpoint === 'lg' || selectedBreakpoint === 'xl') && (
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: selectedBreakpoint === 'md' ? '1fr 1fr 1fr' : '1fr 1fr 1fr 1fr', gap: '8px' }}>
                        {[1, 2, 3, ...(selectedBreakpoint !== 'md' ? [4] : [])].map((i) => (
                          <div key={i} style={{ background: '#dc3545', color: 'white', padding: '12px', borderRadius: '4px', textAlign: 'center' }}>
                            {i}
                          </div>
                        ))}
                      </div>
                      <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                        {selectedBreakpoint === 'md' && 'md:grid-cols-3 (768px+)'}
                        {(selectedBreakpoint === 'lg' || selectedBreakpoint === 'xl') && 'lg:grid-cols-4 (1024px+)'}
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ ...s.card, background: '#fff3cd' }}>
                  <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>
                    Kod HTML:
                  </p>
                  <code style={{ fontSize: '12px', color: '#333' }}>
                    &lt;div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"&gt;
                  </code>
                </div>
              </div>

              <h3 style={{ marginTop: '24px' }}>Pseudo-stany</h3>

              <div style={s.card}>
                <p style={{ fontWeight: 'bold', marginBottom: '12px' }}>Hover, Focus, Active:</p>
                <div style={s.row}>
                  <button
                    style={{
                      background: '#0d6efd',
                      color: 'white',
                      border: 'none',
                      padding: '10px 16px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#0a58ca';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#0d6efd';
                      e.target.style.transform = 'none';
                    }}
                  >
                    hover:bg-blue-700
                  </button>

                  <input
                    type="text"
                    placeholder="Najedź tutaj (focus)"
                    style={{
                      padding: '10px 12px',
                      border: '1px solid #ddd',
                      borderRadius: '6px',
                      fontSize: '13px',
                      outline: 'none',
                      transition: 'all 0.2s'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#0d6efd';
                      e.target.style.boxShadow = '0 0 0 3px rgba(13,110,253,0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#ddd';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={s.comparison}>
                <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Klasy responsywne:</div>
                <ul style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                  <li><code>md:text-2xl</code> — duży tekst na md i wyżej</li>
                  <li><code>hover:bg-red-600</code> — zmiana przy hover</li>
                  <li><code>focus:ring-2</code> — ring przy focus</li>
                  <li><code>md:hidden</code> — ukryty na md i wyżej</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div>
              <h2>Budowanie komponentów z Tailwind</h2>
              <p style={s.description}>
                W Tailwind nie piszesz CSS. Komponenty to kombinacje utility klas.
                Oto praktyczne przykłady.
              </p>

              <h3 style={{ marginTop: '24px' }}>Komponent Button</h3>

              <div style={s.demo}>
                <div style={s.demoTitle}>DEMO: Button z wariantami</div>

                <div style={s.row}>
                  <button
                    style={{
                      background: '#0d6efd',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'all 0.2s',
                      fontWeight: '600'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = '#0a58ca')}
                    onMouseLeave={(e) => (e.target.style.background = '#0d6efd')}
                  >
                    Primary
                  </button>

                  <button
                    style={{
                      background: '#e5e7eb',
                      color: '#1f2937',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'all 0.2s',
                      fontWeight: '600'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = '#d1d5db')}
                    onMouseLeave={(e) => (e.target.style.background = '#e5e7eb')}
                  >
                    Secondary
                  </button>

                  <button
                    style={{
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'all 0.2s',
                      fontWeight: '600'
                    }}
                    onMouseEnter={(e) => (e.target.style.background = '#c82333')}
                    onMouseLeave={(e) => (e.target.style.background = '#dc3545')}
                  >
                    Danger
                  </button>
                </div>

                <div style={s.codeBlock}>
                  {`<!-- Każda klasa robi jedno -->
<button class="
  bg-blue-600    /* background */
  text-white     /* kolor tekstu */
  px-4 py-2      /* padding */
  rounded        /* border-radius */
  font-bold      /* font-weight */
  hover:bg-blue-700    /* hover */
  transition     /* transition */
">
  Kliknij mnie
</button>`}
                </div>
              </div>

              <h3 style={{ marginTop: '24px' }}>Komponent Card</h3>

              <div style={{
                background: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '20px',
                maxWidth: '400px',
                marginTop: '16px'
              }}>
                <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', margin: '0 0 8px 0' }}>
                  Tytuł karty
                </h4>
                <p style={{ fontSize: '14px', color: '#666', margin: '0 0 16px 0', lineHeight: '1.6' }}>
                  To jest zawartość karty. Tailwind pozwala budować komponenty szybko.
                </p>
                <button
                  style={{
                    background: '#0d6efd',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  Dowiedz się więcej
                </button>
              </div>

              <div style={s.codeBlock}>
                {`<div class="bg-white rounded-lg shadow-lg p-5 max-w-md">
  <h2 class="text-2xl font-bold text-gray-800 mb-3">
    Tytuł
  </h2>
  <p class="text-gray-600 text-sm mb-4">
    Opis
  </p>
  <button class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
    Działanie
  </button>
</div>`}
              </div>

              <h3 style={{ marginTop: '24px' }}>Responsive Grid</h3>

              <p style={s.description}>
                1 kolumna na mobile, 2 na tablet, 3 na desktop — wszystko z jednej linii klas!
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '12px',
                marginTop: '16px'
              }}>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      background: '#f0f2f5',
                      padding: '20px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      border: '2px dashed #ccc'
                    }}
                  >
                    <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333' }}>
                      Element {i}
                    </p>
                    <p style={{ fontSize: '12px', color: '#666', margin: '8px 0 0 0' }}>
                      Responsive grid
                    </p>
                  </div>
                ))}
              </div>

              <div style={s.codeBlock}>
                {`<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  <div>Element 1</div>
  <div>Element 2</div>
  <div>Element 3</div>
</div>

<!-- Breakpoints: -->
<!-- - grid-cols-1: mobile (domyślnie) -->
<!-- - sm:grid-cols-2: 640px+ -->
<!-- - md:grid-cols-3: 768px+ -->`}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
