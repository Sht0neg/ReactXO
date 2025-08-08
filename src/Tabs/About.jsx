import React from "react";

export class About extends React.Component{

    constructor(){
        super();
        this.state = {username:"", content:""}
    }

    ChangeUsername = (event) => {
        this.setState({username: event.target.value})
    }

    render(){
        return (
            <div className="about">
                <label htmlFor="username">Имя:</label>
                <input type="text" id="username" value={this.state.username} onChange={this.ChangeUsername}/>

                <label htmlFor="content">Отзыв:</label>
                <textarea type="text" id="content" value={this.state.content}/>

                <button>Сохранить</button>

                <div className="list"></div>
            </div>
        )
    }
}