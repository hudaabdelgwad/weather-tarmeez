import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment/moment";
import "moment/min/locales";
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { fetchWeather } from "./weatherApiSlicer";


const theme = createTheme({
  typography: {
    fontFamily: ["IBM Plex Sans Arabic", "sans-serif"].join(","),
  },
});

function App() {
  
  const dispatch = useDispatch();
  const temp = useSelector((state)=>{
    return state.weather.weather;
  })
 
  
   const isLoading = useSelector((state) => {
    return state.weather.isLoading;
  });

  

//  states
  const [lang,setLang]=useState("en");
    const { t, i18n } = useTranslation();
  const [dateAndTime,setDateAndTime]=useState("")
 




  //handlers

   function handlLanguageTranslate(){

    if (lang==="en") {
      setLang("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    }
    else
    {
        setLang("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDateAndTime(moment().format('LLLL'))
    
    

  }
  useEffect(() => {
    i18n.changeLanguage("en");
    setDateAndTime(moment().format('LLLL'));
    dispatch(fetchWeather());
    
  }, []);
  return (
    <div className="App  bg-bodyBackground ">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div className="h-[100vh] flex justify-center items-center flex-col">
            {/* Card */}
            <div className="bg-cardBackground w-full rounded-md text-white p-3 shadow-lg ">
              {/* content */}
              <div className="">
                {/* city & title */}
                <div dir={`${lang==="en"?"ltr":"rtl"}`} className="flex justify-stent items-end">
                  <Typography
                    variant="h2"
                    className="!mb-0 !font-[600]"
                    gutterBottom
                  >
                    {t("Riyadh")}
                  </Typography>

                  <Typography variant="h5" className="!mr-8" gutterBottom>
                    {dateAndTime}
                  </Typography>
                </div>
                {/* city & title */}

                <hr className="m-2" />

                {/* Degree & Cloud Icon */}
                <div className="flex justify-around  " dir={`${lang==="en"?"ltr":"rtl"}`}>
                  {/* Degree & Description*/}
                  <div>
                    {/* temp */}
                    <div>
                      <div className="flex justify-center items-center">
                        <Typography
                          variant="h1"
                          className="!mr-8 !mb-0 text-right"
                          gutterBottom
                        >
                          {temp.number ?? null}
                        </Typography>
                        {/* TODO: temp icon*/}
                        <img src={temp.icon || null} alt="Weather icon" />
                        {/* TODO: temp icon*/}
                      </div>

                      <Typography variant="h6" className="!capitalize" gutterBottom >
                        {t(temp.condition)}
                      </Typography>

                      {/* min & max */}
                      <div className="flex justify-between gap-3">
                        <Typography variant="h5" className="" gutterBottom>
                          {t('min')} : {temp.min}
                        </Typography>
                        <h1> | </h1>
                        <Typography variant="h5" className="" gutterBottom>
                          {t('max')} : {temp.max}
                        </Typography>
                      </div>
                      {/* min & max */}
                    </div>
                    {/* temp */}
                  </div>
                  {/* Degree & Description*/}

                  <CloudIcon className="!text-[200px]" />
                </div>
                {/* Degree & Cloud Icon */}
              </div>
              {/* content */}
            </div>
            {/* Card */}
            {/* Language button */}
            <div dir={`${lang==="en"?"ltr":"rtl"}`}className={`w-full ${lang==="ar"?"text-left":"text-right"} mt-5`}>
              <Button variant="text" className="!text-white !capitalize " 
              onClick={handlLanguageTranslate}>
              {lang==="en"?"Arabic":"انجليزي"}
              </Button>
            </div>
            {/* Language button */}
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
