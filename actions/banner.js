import axios from 'axios';
import { BASE_URL } from './types';

export const fecthCollectionBanner = ( navigation ) => async (dispatch) => {

    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    axios.get(BASE_URL + '/api/banner/getbanner',  config )
        .then( async data => {
                
                await  dispatch({
                    type: "LOAD_BANNER",
                    banner: {
                        banner : data.data,
                    }
                });

            await navigation.navigate('Main');
        })
        .catch(error => {
            console.log(error);
        })
}