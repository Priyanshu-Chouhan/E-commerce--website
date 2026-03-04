import { put, call, takeLatest } from "redux-saga/effects";
import { fetchProductRequest,fetchProductSuccess, fetchProductFailure } from "./productSlice";
import { axiosClient } from "../services/axiosClient";
import { API_URL } from "../constants/api";

function* fetchProduct() {
  try {
     console.log("Saga Worker Running");
    const res = yield call(axiosClient.get, API_URL.PRODUCTS);
     console.log("API Response:", res);
    yield put(fetchProductSuccess(res.data));
  } catch (err: any) {
    yield put(fetchProductFailure(err.message));
    console.log("Saga Error:", err);
  }
}

export function* watchFetchProducts() {
  yield takeLatest(
    fetchProductRequest.type ,fetchProduct
  )
}
