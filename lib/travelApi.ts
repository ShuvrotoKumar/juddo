import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Destination {
  id: number;
  name: string;
  country: string;
  price: string;
  duration: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
}

export const travelApi = createApi({
  reducerPath: "travelApi",
  // Use public/ JSON files via root-relative paths
  baseQuery: fetchBaseQuery({ baseUrl: "" }),
  endpoints: (builder) => ({
    destinations: builder.query<Destination[], void>({
      query: () => "destinations.json",
    }),
    testimonials: builder.query<Testimonial[], void>({
      query: () => "testimonials.json",
    }),
  }),
});

export const { useDestinationsQuery, useTestimonialsQuery } = travelApi;
