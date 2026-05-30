import {GlobalStyle, Wrapper} from "../GlobalStyle.js";
import Header from "../components/Header/Header.jsx";
import Loader from "../Loader/Loader.jsx";
import Main from "../components/Main/Main.jsx";
import {Outlet} from "react-router-dom";
import {useCallback, useEffect, useState} from "react";
import {fetchCards} from "../services/api.js";

const MainPage = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [cards, setCards] = useState([]);
    const getCards = useCallback(async ()=> {
        try{
            setLoading(true);
            const data = await fetchCards({
                token: 'bgc0b8awbwas6g5g5k5o5s5w606g37w3cc3bo3b83k39s3co3c83c03ck',
            });
            if (data) setCards(data);
        } catch(err){
            setError(err.message)
        } finally {
            setLoading(false);
        }
    }, [])

    useEffect(() => {
        getCards();
    },[getCards]);

    return (
        <>
            <Wrapper>
                <GlobalStyle/>
                <Header/>
                <Main cards={cards} loading={loading}/>
                <Outlet/>
            </Wrapper>
        </>
    )
}

export default MainPage;

