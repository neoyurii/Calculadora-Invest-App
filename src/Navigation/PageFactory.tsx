import { JSX } from "react";
import Home from "../Pages/Calculate/page";

export type Pages = "home" | "historic"

export class PageFactory{
    static selectPage(page: Pages): JSX.Element{
        switch (page) {
            case "home":
                return <Home/>
            default:
                return <Home/>
        }
    }
}