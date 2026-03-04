
import {watchFetchProducts} from '../products/productSaga'
import {all} from "redux-saga/effects"

export default function* rootSaga() {
    yield all([
       watchFetchProducts() ,
    ])
}
