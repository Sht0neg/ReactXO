import React from "react";
import Cell from "../Cell/Cell";
import "./Field.css"

class Field extends React.Component{
    constructor(props){
        super(props);
        let field = []
        for (let i = 0; i < 9; i++){
            field.push(null)
        }
        this.state = {field:field}
        this.combs = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ]
    }

    CheckWin(){
        const symbol = this.props.turn
        for (const comb of this.combs){
            let flag = true
            for (const i of comb){
                if (this.state.field[i] !== symbol){
                    flag = false
                    break
                }
            }
            if (flag){
                this.props.setWin(symbol)
                break
            }
        }
    }

    CheckDraw(){
        let flag = true
        for (const cell of this.state.field){
            if(cell == null){
                flag = false
                break
            }
        }
        console.log(flag)
        if (flag){
            this.props.setDraw()
        }
    }

    ClickCell = (cellIndex) => {
        if (this.state.field[cellIndex] || this.props.win) return
        this.setState(
            (currentState) => {
                const coppiedField = Object.assign([], currentState.field)
                coppiedField[cellIndex] = this.props.turn
                return {field:coppiedField}
            },
            () => {
                this.CheckWin()
                this.CheckDraw()
                this.props.changeTurn()
            }
        )
    }

    ResetField = () => {
        let field = []
        for (let i = 0; i < 9; i++){
            field.push(null)
        }
        this.setState({field:field})
        this.props.reset()
    }

    render(){
        const cells_array = []
        for (let i = 0; i < 9; i++){
            cells_array.push(<Cell content={this.state.field[i]} key={i} index={i} click={() => this.ClickCell(i)}/>);
        }
        let reloadButton = null
        if (this.props.draw || this.props.win) {
            reloadButton = <button onClick={this.ResetField} >Перезапустить игру</button>
        }
        return(
            <div className="field-container">
                <div className="field">
                    {cells_array}
                </div>
                {reloadButton}
            </div>
        )
    }
}

export default Field