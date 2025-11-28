import axios from 'axios';

const setAuthToken = async (token) => {
	if (token) {
		console.log("TOKEN header" , token);
		axios.defaults.headers.common['x-auth-token'] = token;
	} else {
		delete axios.defaults.headers.common['x-auth-token'];
	}
};

export default setAuthToken;
