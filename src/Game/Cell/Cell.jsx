import "./Cell.css"

function Cell(props){
    return(
        <div className="cell" onClick={props.click}>
            {props.content}
        </div>
    )
}

export default Cell