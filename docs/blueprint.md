# **App Name**: StyleSage

## Core Features:

- User Profile Management: Allow users to create and manage profiles, including preferences and style choices. Persist the profile in Firestore.
- Outfit Data Storage: Store outfit data, allowing users to save and organize their favorite outfits. Persist in Firestore.
- Weather Data Integration: Integrate with weather APIs to fetch current weather data for the user's location to use as a tool when suggesting outfits.
- Outfit Recommendations: Suggest outfits based on user preferences, current weather conditions, and outfit data using a LLM to incorporate constraints like weather and user preference when making the recommendation.
- Image Search Integration: Integrate with image search APIs to allow users to find similar clothing items or outfits.
- Outfit Display: Display recommended outfits in an appealing and user-friendly format.
- Firebase Integration: Use Cloud Functions to fetch external data, process outfit suggestions, and manage image search APIs, using Firebase Hosting to deliver the app.

## Style Guidelines:

- Primary color: Earthy green (#8FBC8F), reflecting nature and versatility.
- Background color: Light beige (#F5F5DC), for a soft, neutral backdrop.
- Accent color: Warm orange (#E9967A), providing a pop of style and energy.
- Headline font: 'Playfair', a modern sans-serif with an elegant feel; body font: 'PT Sans', a humanist sans-serif.
- Use clean, modern icons for weather conditions, clothing categories, and user preferences.
- Clean and modern layout, with a focus on visual appeal and ease of navigation.
- Subtle transitions and animations to enhance user experience when outfits load and user preferences change.