function Conditional({ changePage }) {
  function onHandleClick(this_page) {
    changePage(this_page);
  }

  return (
    <>
      <button onClick={() => onHandleClick("emoji")}>Change Emoji</button>
      <button onClick={() => onHandleClick("users")}>Users List</button>
    </>
  );
}

export default Conditional;
