/* eslint-disable @typescript-eslint/no-explicit-any */

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://salon-api-service-569095250198.us-central1.run.app/api/v1',
});

export const processRequest = async (data: any) => {
  const response = await api.post('/process', data);
  return response.data;
};
