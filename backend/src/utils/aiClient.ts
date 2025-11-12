import axios from 'axios';
import logger from './logger';

const baseURL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

export const aiClient = axios.create({
  baseURL,
  timeout: 15_000,
});

export const allocateBudget = async (payload: unknown) => {
  try {
    const { data } = await aiClient.post('/allocate', payload);
    return data;
  } catch (error) {
    logger.error('AI allocation request failed', error as Error);
    throw error;
  }
};

export const analyzeBehavior = async (payload: unknown) => {
  try {
    const { data } = await aiClient.post('/behavior', payload);
    return data;
  } catch (error) {
    logger.error('AI behavior analysis failed', error as Error);
    throw error;
  }
};

export const projectWealth = async (payload: unknown) => {
  try {
    const { data } = await aiClient.post('/projections', payload);
    return data;
  } catch (error) {
    logger.error('AI projection failed', error as Error);
    throw error;
  }
};

export const analyzeEmotion = async (payload: unknown) => {
  try {
    const { data } = await aiClient.post('/emotion', payload);
    return data;
  } catch (error) {
    logger.error('AI emotion analysis failed', error as Error);
    throw error;
  }
};
