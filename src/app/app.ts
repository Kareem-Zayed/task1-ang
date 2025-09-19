import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { EndSite } from "./components/end-site/end-site";
import { Start } from "./components/start/start";
import { About } from "./components/about/about";
import { Portfolio } from "./components/portfolio/portfolio";
import { Contact } from "./components/contact/contact";
import { NotFound } from "./components/not-found/not-found";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, EndSite, Start, About, Portfolio, Contact, NotFound],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task1-ang');
}
