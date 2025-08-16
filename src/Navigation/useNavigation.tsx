import { useState } from "react";
import { Pages } from "./PageFactory";

export function useNavigation(){
    const [currentPage, setCurrentPage] = useState<Pages>('home');

    function changePage(page: Pages){
        setCurrentPage(page)
    }

    return{
        currentPage,
        changePage
    }
}