function AnsichtNeu() {
  return (
    <section className="ansicht">
      <h2>Neu</h2>
      <form className="formular">
        <label>
          Titel
          <input type="text" />
        </label>
        <label>
          Genre
          <input type="text" />
        </label>
        <label>
          Autor/Regisseur
          <input type="text" />
        </label>
        <label>
          Review
          <textarea rows={3} />
        </label>
        <label>
          <input type="checkbox" /> Gelesen/Gesehen
        </label>
        <label>
          <input type="checkbox" /> In Besitz
        </label>
        <label>
          Rating
          <input type="number" min={1} max={5} />
        </label>
        <button type="submit">Speichern</button>
      </form>
    </section>
  )
}

export default AnsichtNeu
