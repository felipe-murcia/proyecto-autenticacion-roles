
import axios from 'axios';
import { config } from '../config/config';

export const HttpClient = axios.create({
	baseURL: config.api.baseUrl,
	timeout: config.api.timeout,
	headers: {
		'Content-Type': 'application/json',
		//Authorization: `Bearer ${appConfig.PUBLIC_API_TOKEN}`,
	},
});
 