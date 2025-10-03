import { Component } from '@angular/core';
import { Card } from "./card/card";

@Component({
  selector: 'app-root',
  imports: [Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  posts =[  
    {
      title: "Baobab",
      username: "joseph",
      content: "See this awesome tree from Africa nature",
      imageUrl: "assets/baobab.jpg"
    },
    {
      title: "Bois rouge",
      username: "Alphonse",
      content: "Bois rouge dans la nature Africaine",
      imageUrl: "assets/bois-rouge.jpg"
    },
    {
      title: "Baillonella",
      username: "Alphonse",
      content: "Au centre de la forêt camerounaise",
      imageUrl: "assets/Baillonella.jpg"
    },
    {
      title: "Baobab",
      username: "joseph",
      content: "See this awesome tree from Africa nature",
      imageUrl: "assets/baobab.jpg"
    }
  ]
}
