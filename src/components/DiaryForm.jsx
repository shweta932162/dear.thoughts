function DiaryForm({ date, setDate, entry, setEntry, saveEntry }) {
  return (
    <>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <textarea
        placeholder="Write your diary here..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <button onClick={saveEntry}>💾 Save Entry</button>
    </>
  );
}

export default DiaryForm;
