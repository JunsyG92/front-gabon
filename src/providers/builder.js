import axios from 'axios';

import { ErrorBuilder } from './Error';

type Method = "REPORT" | "GET" |  "POST" | "PATCH" | "PUT" | "DELETE";

interface Context { 
    url: string; 
    method: Method;
    httpQuery?: any;
    payload?: any;
    config?: any
}

interface ConfigAxiosInit {
    baseURL: string;
    withCredentials: boolean;
    headers: any;
    details: Details;
}
interface Details { name?: string; version: string; }
interface ApiBuilder { details: Details; fn: Function }
interface Parse { response: any; error: any }

export class Builder {
    config: ConfigAxiosInit

    constructor(config: ConfigAxiosInit) {
        axios.defaults.withCredentials = true;
        this.config = config
    }
    /**
     * Private function: api()
     * Return an object with the details of the API and a function that create an
     * Axios instance with the configuration of the API.
     *
     * @return {ApiBuilder} - An object with the details of the API and a function
     * that create an Axios instance with the configuration of the API.
     */

    private api(args = {}): ApiBuilder {
        const { details, ...base } = this.config
        return {
            details,
            fn: (): any => {
                const instance = axios.create({ ...base, headers: { ...base.headers, ...args } })
                this.interceptor(instance);
                return instance
            },
        }
    }

    /**
     * Private function: httpQueries()
     * Build HTTP query string from context
     * @param {Context} context - Context to build query string from
     * @returns {string} - Query string
     */
    private httpQueries(context: Context): string {
        const { url, httpQuery } = context;

        const queries = Object.entries(httpQuery || {});
        const httpQueries = queries
            .reduce((acc, [key, val], index) => {
            
                if (index > 0 && index <= (queries.length - 1)) {
                    acc += val ? `&${key}=${val.toString()}` : `&${key}`;
                } else {
                    acc += val ? `?${key}=${val.toString()}` : `?${key}`;
                }
                return acc;
            }, '');

      return `${url}${httpQueries}`;
    }

    private interceptor = (instance: any) => instance.interceptors.response.use((response: any) => {
        const { data } = response;
        return Promise.resolve({ data })
    })

    /**
     * Private function: parse()
     * Return a parse function
     * @returns {Parse} - Parse function
     */
    private parse(): Parse {
        return {
            response: ({ data }: { data: any }) => data,
            error: (err: any) => {
                throw new ErrorBuilder({
                    content: err.response.data,
                    status: err.response.status,
                    statusText: err.response.statusText
                });
            }
        }
    }


    /**
     * Private function: req()
     * Make a request to the API with the given context
     * @param {Context} context - Context to use for the request
     * @returns {Promise<AxiosResponse<any>>} - The result of the request
     */
    private run(context: Context): Promise<any> {
        const { payload: data, method, config } = context;
        const url = this.httpQueries(context);
        return this.api(config).fn().request({ url, data, method })
    }

    /**
     * Public function: exec()
     * Execute the request with the given context
     * @param {Context} context - Context to use for the request
     * @returns {Promise<any>} - The result of the request
     */
    public exec(context: Context): Promise<any> {
        return this.run(context)
            .then(this.parse().response)
            .catch(this.parse().error)
    }
}