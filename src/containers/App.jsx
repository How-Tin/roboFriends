import React from 'react'
import CardList from '../components/CardList'
import Search from '../components/Search'
import Scroll from '../components/Scroll'
import './App.css';



class App extends React.Component{
  constructor(){
    super();
    this.state = {robots:[],inputfield:'',loading:true,searching:false};
  }

  onchange = (e)=>{
    this.setState({inputfield:e.target.value,searching:true});
    clearTimeout(this._t);
    this._t = setTimeout(()=>{this.setState({searching:false});},550);
  }

 componentDidMount(){
  fetch('https://jsonplaceholder.typicode.com/users').then(data=>data.json()).then(user=>this.setState({robots:user,loading:false}));
 }

  render(){
    console.log(import.meta.env.VITE_HELLO);
    const filterRobo = this.state.robots.filter(robo=>{return robo.name.toLowerCase().includes(this.state.inputfield.toLowerCase())});
    return (
              <div className='tc'>
                <h1 className='f1'>RoboFriends</h1>
                <Search inputfield={this.onchange}/>
                {this.state.loading?(<h1>Loading...</h1>):
                  (  
                      this.state.searching?(<h1 className='f2'>Searching...</h1>):
                         filterRobo.length === 0 ? (
                        <h1 className='f3'>沒有符合「{this.state.inputfield}」的機器人</h1>
                        ) : (
                              <Scroll>
                                  <CardList robots = {filterRobo}/>
                              </Scroll>
                            ) 
                  )
                }
               </div>
      )
    }
}

export default App;
