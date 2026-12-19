function Search(props) {
  return (
    <>
      <div className="react">
        <input type="text" id="java" />
        <button
          onClick={() => {
            props.getinput(document.getElementById("java").value);
          }}
        >
          Fetch
        </button>
      </div>
    </>
  );
}

export default Search;