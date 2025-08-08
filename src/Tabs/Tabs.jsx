import React from "react";
import Welcome from "./Welcome";
import { Game } from "../Game/Game";
import { About } from "./About";

export class Tabs extends React.Component{
    constructor(){
        super();
        this.state = {
            activeTab: <Welcome/>
        }
    }

    changeTab = (component) => {
        this.setState({activeTab:component})
    }

    render(){
        return(
            <div className="tabs-container">
                <nav>
                    <button onClick={() => this.changeTab(<Welcome/>)}>Главная</button>
                    <button onClick={() => this.changeTab(<Game/>)}>Игра</button>
                    <button onClick={() => this.changeTab(<About/>)}>О нас</button>
                </nav>
                <main className="tabs-content">
                    {this.state.activeTab}
                </main>
            </div>
        )
    }
}