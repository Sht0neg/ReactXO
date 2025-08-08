import React from "react";
import Field from "./Field/Field";

export class Game extends React.Component {

    constructor(){
        super();
        this.state = {turn:"X", win:null, draw:false}
    }

    ChangeTurn = () => {
        this.setState((PrevState) => {
            return {turn: PrevState.turn == "X" ? "O" : "X"};
        })
    }

    SetWin = (winnerSymbol) => {
        this.setState({win:winnerSymbol})
    }

    SetDraw = () => {
        this.setState({draw:true})
    }

    ResetGame = () => {
        this.setState({turn:"X", win:null, draw:false})
    }

    render(){

        let labelWin = null
        if (this.state.win) {
            labelWin = <h2>Игрок {this.state.win} победил!</h2>
        }
        else if (this.state.draw){
            labelWin = <h2>Ничья!</h2>
        }

        return (
            <div className="game">
                {labelWin}
                <Field 
                    turn={this.state.turn} 
                    changeTurn={this.ChangeTurn} 
                    setWin={this.SetWin} 
                    setDraw={this.SetDraw} 
                    win={this.state.win} 
                    draw={this.state.draw}
                    reset={this.ResetGame}
                />
            </div>
        )
    }
}