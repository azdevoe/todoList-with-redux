import { useDispatch,useSelector } from "react-redux";
import {type AppDispatch,type RootState } from "../todoSlicer";


export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
