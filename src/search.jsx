function Search() {
    function fetchData() {
        alert("Fetch button clicked");
    }

    return (
        <>
            <div className="react">
                <input type="text" id="java" />
                <button onClick={()=>{props.getinput(document.getElementById)}}>Fetch</button>
            </div>
        </>
    );
}

export default Search;