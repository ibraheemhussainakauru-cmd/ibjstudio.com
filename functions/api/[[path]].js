// IBJSTUDIO backend: one Cloudflare Pages Function that serves every /api/* route.
// Needs: a D1 database bound as DB, and the secrets listed in DEPLOY.md.
// Never put secrets in this file. They come from Cloudflare "Variables and Secrets".

// Server-controlled USD prices. The browser can never change these.
const CATALOG = {
 "anime-prompts-pic-299": {
  "t": "Anime prompts (picture)",
  "p": 2.99
 },
 "moonlit-swordsman-pic-299": {
  "t": "Moonlit swordsman (picture)",
  "p": 2.99
 },
 "wolf-companion-at-lantern-sunset-pic-299": {
  "t": "Wolf companion at lantern sunset (picture)",
  "p": 2.99
 },
 "silver-haired-scout-neon-city-pic-299": {
  "t": "Silver-haired scout, neon city (picture)",
  "p": 2.99
 },
 "anime-pack-of-5-pic-999": {
  "t": "Anime pack of 5 (picture)",
  "p": 9.99
 },
 "rainy-day-fox-pic-299": {
  "t": "Rainy-day fox (picture)",
  "p": 2.99
 },
 "elephant-and-lion-cub-pic-299": {
  "t": "Elephant and lion cub (picture)",
  "p": 2.99
 },
 "cartoon-pack-of-5-pic-999": {
  "t": "Cartoon pack of 5 (picture)",
  "p": 9.99
 },
 "storyteller-under-the-baobab-pic-299": {
  "t": "Storyteller under the baobab (picture)",
  "p": 2.99
 },
 "hausa-pack-of-5-pic-999": {
  "t": "Hausa pack of 5 (picture)",
  "p": 9.99
 },
 "yoruba-picture-prompt-pic-299": {
  "t": "Yoruba picture prompt (picture)",
  "p": 2.99
 },
 "yoruba-pack-of-5-pic-999": {
  "t": "Yoruba pack of 5 (picture)",
  "p": 9.99
 },
 "igbo-storyteller-at-sunset-pic-299": {
  "t": "Igbo storyteller at sunset (picture)",
  "p": 2.99
 },
 "igbo-pack-of-5-pic-999": {
  "t": "Igbo pack of 5 (picture)",
  "p": 9.99
 },
 "fulani-storyteller-with-cattle-pic-299": {
  "t": "Fulani storyteller with cattle (picture)",
  "p": 2.99
 },
 "fulani-pack-of-5-pic-999": {
  "t": "Fulani pack of 5 (picture)",
  "p": 9.99
 },
 "learning-the-qur-an-together-pic-299": {
  "t": "Learning the Qur’an together (picture)",
  "p": 2.99
 },
 "children-learning-to-pray-pic-299": {
  "t": "Children learning to pray (picture)",
  "p": 2.99
 },
 "kindness-and-good-manners-pic-299": {
  "t": "Kindness and good manners (picture)",
  "p": 2.99
 },
 "muslim-children-pack-of-5-pic-999": {
  "t": "Muslim children pack of 5 (picture)",
  "p": 9.99
 },
 "bible-stories-for-kids-pic-299": {
  "t": "Bible stories for kids (picture)",
  "p": 2.99
 },
 "prayer-and-grace-for-kids-pic-299": {
  "t": "Prayer and grace for kids (picture)",
  "p": 2.99
 },
 "christian-children-pack-of-5-pic-999": {
  "t": "Christian children pack of 5 (picture)",
  "p": 9.99
 },
 "rooftop-kiss-at-night-pic-299": {
  "t": "Rooftop kiss at night (picture)",
  "p": 2.99
 },
 "romance-pack-of-5-pic-999": {
  "t": "Romance pack of 5 (picture)",
  "p": 9.99
 },
 "traditional-wedding-couple-pic-299": {
  "t": "Traditional wedding couple (picture)",
  "p": 2.99
 },
 "three-generation-family-portrait-pic-299": {
  "t": "Three-generation family portrait (picture)",
  "p": 2.99
 },
 "wedding-couple-lace-and-roses-pic-299": {
  "t": "Wedding couple, lace and roses (picture)",
  "p": 2.99
 },
 "couples-family-and-group-pack-of-5-pic-999": {
  "t": "Couples, family and group pack of 5 (picture)",
  "p": 9.99
 },
 "ace-of-hearts-breakthrough-pic-299": {
  "t": "Ace of hearts breakthrough (picture)",
  "p": 2.99
 },
 "cinematic-pack-of-5-pic-999": {
  "t": "Cinematic pack of 5 (picture)",
  "p": 9.99
 },
 "fedora-and-sunglasses-portrait-pic-299": {
  "t": "Fedora and sunglasses portrait (picture)",
  "p": 2.99
 },
 "portrait-and-fashion-pic-299": {
  "t": "Portrait and fashion (picture)",
  "p": 2.99
 },
 "fire-and-water-portrait-pic-299": {
  "t": "Fire and water portrait (picture)",
  "p": 2.99
 },
 "autumn-rain-red-sweater-pic-299": {
  "t": "Autumn rain, red sweater (picture)",
  "p": 2.99
 },
 "smoke-and-aviators-portrait-pic-299": {
  "t": "Smoke and aviators portrait (picture)",
  "p": 2.99
 },
 "cozy-teddy-bear-portrait-pic-299": {
  "t": "Cozy teddy bear portrait (picture)",
  "p": 2.99
 },
 "portrait-and-fashion-pack-of-5-pic-999": {
  "t": "Portrait and fashion pack of 5 (picture)",
  "p": 9.99
 },
 "business-and-advert-pic-399": {
  "t": "Business and advert (picture)",
  "p": 3.99
 },
 "business-pack-of-5-pic-999": {
  "t": "Business pack of 5 (picture)",
  "p": 9.99
 },
 "modest-abaya-marble-hall-pic-299": {
  "t": "Modest abaya, marble hall (picture)",
  "p": 2.99
 },
 "modest-abaya-studio-light-pic-299": {
  "t": "Modest abaya, studio light (picture)",
  "p": 2.99
 },
 "ivory-cape-jumpsuit-pic-299": {
  "t": "Ivory cape jumpsuit (picture)",
  "p": 2.99
 },
 "couture-runway-gown-pic-299": {
  "t": "Couture runway gown (picture)",
  "p": 2.99
 },
 "golden-couture-gown-pic-299": {
  "t": "Golden couture gown (picture)",
  "p": 2.99
 },
 "fashion-pack-of-5-pic-999": {
  "t": "Fashion pack of 5 (picture)",
  "p": 9.99
 },
 "salon-and-beauty-picture-prompt-pic-299": {
  "t": "Salon and beauty picture prompt (picture)",
  "p": 2.99
 },
 "salon-and-beauty-pack-of-5-pic-999": {
  "t": "Salon and beauty pack of 5 (picture)",
  "p": 9.99
 },
 "restaurant-and-food-picture-prompt-pic-299": {
  "t": "Restaurant and food picture prompt (picture)",
  "p": 2.99
 },
 "restaurant-and-food-pack-of-5-pic-999": {
  "t": "Restaurant and food pack of 5 (picture)",
  "p": 9.99
 },
 "real-estate-picture-prompt-pic-299": {
  "t": "Real estate picture prompt (picture)",
  "p": 2.99
 },
 "real-estate-pack-of-5-pic-999": {
  "t": "Real estate pack of 5 (picture)",
  "p": 9.99
 },
 "skincare-and-cosmetics-picture-prompt-pic-299": {
  "t": "Skincare and cosmetics picture prompt (picture)",
  "p": 2.99
 },
 "skincare-and-cosmetics-pack-of-5-pic-999": {
  "t": "Skincare and cosmetics pack of 5 (picture)",
  "p": 9.99
 },
 "events-and-weddings-picture-prompt-pic-299": {
  "t": "Events and weddings picture prompt (picture)",
  "p": 2.99
 },
 "events-and-weddings-pack-of-5-pic-999": {
  "t": "Events and weddings pack of 5 (picture)",
  "p": 9.99
 },
 "fitness-and-wellness-picture-prompt-pic-299": {
  "t": "Fitness and wellness picture prompt (picture)",
  "p": 2.99
 },
 "fitness-and-wellness-pack-of-5-pic-999": {
  "t": "Fitness and wellness pack of 5 (picture)",
  "p": 9.99
 },
 "education-and-training-picture-prompt-pic-299": {
  "t": "Education and training picture prompt (picture)",
  "p": 2.99
 },
 "education-and-training-pack-of-5-pic-999": {
  "t": "Education and training pack of 5 (picture)",
  "p": 9.99
 },
 "drama-picture-prompt-pic-299": {
  "t": "Drama picture prompt (picture)",
  "p": 2.99
 },
 "drama-pack-of-5-pic-999": {
  "t": "Drama pack of 5 (picture)",
  "p": 9.99
 },
 "gardens-and-golden-years-picture-prompt-pic-299": {
  "t": "Gardens and golden years picture prompt (picture)",
  "p": 2.99
 },
 "gardens-and-golden-years-pack-of-5-pic-999": {
  "t": "Gardens and golden years pack of 5 (picture)",
  "p": 9.99
 },
 "starter-bundle-pic-999": {
  "t": "Starter bundle (picture)",
  "p": 9.99
 },
 "bundles-pack-of-5-pic-999": {
  "t": "Bundles pack of 5 (picture)",
  "p": 9.99
 },
 "anime-video-prompts-vid-499": {
  "t": "Anime video prompts (video)",
  "p": 4.99
 },
 "anime-pack-of-5-vid-1499": {
  "t": "Anime pack of 5 (video)",
  "p": 14.99
 },
 "rainy-day-fox-animated-vid-499": {
  "t": "Rainy-day fox, animated (video)",
  "p": 4.99
 },
 "cartoon-pack-of-5-vid-1499": {
  "t": "Cartoon pack of 5 (video)",
  "p": 14.99
 },
 "hausa-video-prompt-vid-499": {
  "t": "Hausa video prompt (video)",
  "p": 4.99
 },
 "hausa-pack-of-5-vid-1499": {
  "t": "Hausa pack of 5 (video)",
  "p": 14.99
 },
 "yoruba-video-prompt-vid-499": {
  "t": "Yoruba video prompt (video)",
  "p": 4.99
 },
 "yoruba-pack-of-5-vid-1499": {
  "t": "Yoruba pack of 5 (video)",
  "p": 14.99
 },
 "igbo-video-prompt-vid-499": {
  "t": "Igbo video prompt (video)",
  "p": 4.99
 },
 "igbo-pack-of-5-vid-1499": {
  "t": "Igbo pack of 5 (video)",
  "p": 14.99
 },
 "fulani-video-prompt-vid-499": {
  "t": "Fulani video prompt (video)",
  "p": 4.99
 },
 "fulani-pack-of-5-vid-1499": {
  "t": "Fulani pack of 5 (video)",
  "p": 14.99
 },
 "how-children-pray-animated-vid-499": {
  "t": "How children pray, animated (video)",
  "p": 4.99
 },
 "bismillah-and-daily-duas-vid-499": {
  "t": "Bismillah and daily duas (video)",
  "p": 4.99
 },
 "muslim-children-pack-of-5-vid-1499": {
  "t": "Muslim children pack of 5 (video)",
  "p": 14.99
 },
 "bible-story-animations-vid-499": {
  "t": "Bible story animations (video)",
  "p": 4.99
 },
 "sunday-school-stories-vid-499": {
  "t": "Sunday school stories (video)",
  "p": 4.99
 },
 "christian-children-pack-of-5-vid-1499": {
  "t": "Christian children pack of 5 (video)",
  "p": 14.99
 },
 "romance-video-prompt-vid-499": {
  "t": "Romance video prompt (video)",
  "p": 4.99
 },
 "romance-pack-of-5-vid-1499": {
  "t": "Romance pack of 5 (video)",
  "p": 14.99
 },
 "couples-family-and-group-video-prompt-vid-499": {
  "t": "Couples, family and group video prompt (video)",
  "p": 4.99
 },
 "couples-family-and-group-pack-of-5-vid-1499": {
  "t": "Couples, family and group pack of 5 (video)",
  "p": 14.99
 },
 "cinematic-scenes-vid-499": {
  "t": "Cinematic scenes (video)",
  "p": 4.99
 },
 "cinematic-pack-of-5-vid-1499": {
  "t": "Cinematic pack of 5 (video)",
  "p": 14.99
 },
 "modest-abaya-walk-vid-499": {
  "t": "Modest abaya walk (video)",
  "p": 4.99
 },
 "portrait-and-fashion-pack-of-5-vid-1499": {
  "t": "Portrait and fashion pack of 5 (video)",
  "p": 14.99
 },
 "adverts-and-promos-vid-499": {
  "t": "Adverts and promos (video)",
  "p": 4.99
 },
 "business-pack-of-5-vid-1499": {
  "t": "Business pack of 5 (video)",
  "p": 14.99
 },
 "couture-runway-walk-vid-499": {
  "t": "Couture runway walk (video)",
  "p": 4.99
 },
 "fashion-pack-of-5-vid-1499": {
  "t": "Fashion pack of 5 (video)",
  "p": 14.99
 },
 "salon-and-beauty-video-prompt-vid-499": {
  "t": "Salon and beauty video prompt (video)",
  "p": 4.99
 },
 "salon-and-beauty-pack-of-5-vid-1499": {
  "t": "Salon and beauty pack of 5 (video)",
  "p": 14.99
 },
 "restaurant-and-food-video-prompt-vid-499": {
  "t": "Restaurant and food video prompt (video)",
  "p": 4.99
 },
 "restaurant-and-food-pack-of-5-vid-1499": {
  "t": "Restaurant and food pack of 5 (video)",
  "p": 14.99
 },
 "real-estate-video-prompt-vid-499": {
  "t": "Real estate video prompt (video)",
  "p": 4.99
 },
 "real-estate-pack-of-5-vid-1499": {
  "t": "Real estate pack of 5 (video)",
  "p": 14.99
 },
 "skincare-and-cosmetics-video-prompt-vid-499": {
  "t": "Skincare and cosmetics video prompt (video)",
  "p": 4.99
 },
 "skincare-and-cosmetics-pack-of-5-vid-1499": {
  "t": "Skincare and cosmetics pack of 5 (video)",
  "p": 14.99
 },
 "events-and-weddings-video-prompt-vid-499": {
  "t": "Events and weddings video prompt (video)",
  "p": 4.99
 },
 "events-and-weddings-pack-of-5-vid-1499": {
  "t": "Events and weddings pack of 5 (video)",
  "p": 14.99
 },
 "fitness-and-wellness-video-prompt-vid-499": {
  "t": "Fitness and wellness video prompt (video)",
  "p": 4.99
 },
 "fitness-and-wellness-pack-of-5-vid-1499": {
  "t": "Fitness and wellness pack of 5 (video)",
  "p": 14.99
 },
 "education-and-training-video-prompt-vid-499": {
  "t": "Education and training video prompt (video)",
  "p": 4.99
 },
 "education-and-training-pack-of-5-vid-1499": {
  "t": "Education and training pack of 5 (video)",
  "p": 14.99
 },
 "drama-and-short-film-vid-499": {
  "t": "Drama and short film (video)",
  "p": 4.99
 },
 "drama-pack-of-5-vid-1499": {
  "t": "Drama pack of 5 (video)",
  "p": 14.99
 },
 "gardens-and-golden-years-video-prompt-vid-499": {
  "t": "Gardens and golden years video prompt (video)",
  "p": 4.99
 },
 "gardens-and-golden-years-pack-of-5-vid-1499": {
  "t": "Gardens and golden years pack of 5 (video)",
  "p": 14.99
 },
 "rooftop-sunset-braided-girl-pic-299": {
  "t": "Rooftop sunset, braided girl (picture)",
  "p": 2.99
 },
 "african-print-gown-and-gele-pic-299": {
  "t": "African print gown and gele (picture)",
  "p": 2.99
 },
 "african-print-portrait-at-sunset-pic-299": {
  "t": "African print portrait at sunset (picture)",
  "p": 2.99
 },
 "hausa-man-in-a-black-babban-riga-pic-299": {
  "t": "Hausa man in a black babban riga (picture)",
  "p": 2.99
 },
 "africa-anime-picture-pack-of-5-pic-999": {
  "t": "Africa anime picture pack of 5 (picture)",
  "p": 9.99
 },
 "africa-anime-video-prompt-vid-499": {
  "t": "Africa anime video prompt (video)",
  "p": 4.99
 },
 "africa-anime-video-pack-of-5-vid-1499": {
  "t": "Africa anime video pack of 5 (video)",
  "p": 14.99
 },
 "kingdom-pdf-499": {
  "t": "The Kingdom of His Obsession (PDF)",
  "p": 4.99
 }
};
const HUBS = [{"id": "n-pic-african-tales-fulani", "title": "Fulani", "k": "pic", "group": "African tales"}, {"id": "n-pic-african-tales-hausa", "title": "Hausa", "k": "pic", "group": "African tales"}, {"id": "n-pic-african-tales-igbo", "title": "Igbo", "k": "pic", "group": "African tales"}, {"id": "n-pic-african-tales-yoruba", "title": "Yoruba", "k": "pic", "group": "African tales"}, {"id": "n-pic-anime", "title": "Anime", "k": "pic", "group": ""}, {"id": "n-pic-anime-africa", "title": "Africa anime", "k": "pic", "group": "Anime"}, {"id": "n-pic-bundles", "title": "Bundles", "k": "pic", "group": ""}, {"id": "n-pic-business", "title": "Business", "k": "pic", "group": ""}, {"id": "n-pic-business-education-and-training", "title": "Education and training prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-events-and-weddings", "title": "Events and weddings prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-fashion", "title": "Fashion prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-fitness-and-wellness", "title": "Fitness and wellness prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-real-estate", "title": "Real estate prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-restaurant-and-food", "title": "Restaurant and food prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-salon-and-beauty", "title": "Salon and beauty prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-business-skincare-and-cosmetics", "title": "Skincare and cosmetics prompts", "k": "pic", "group": "Business"}, {"id": "n-pic-cartoon", "title": "Cartoon", "k": "pic", "group": ""}, {"id": "n-pic-cinematic", "title": "Cinematic", "k": "pic", "group": ""}, {"id": "n-pic-couples-family-and-group", "title": "Couples, family and group", "k": "pic", "group": ""}, {"id": "n-pic-drama", "title": "Drama", "k": "pic", "group": ""}, {"id": "n-pic-gardens-and-golden-years", "title": "Gardens and golden years", "k": "pic", "group": ""}, {"id": "n-pic-kids-and-faith-christian-children", "title": "Christian children", "k": "pic", "group": "Kids and Faith"}, {"id": "n-pic-kids-and-faith-muslim-children", "title": "Muslim children", "k": "pic", "group": "Kids and Faith"}, {"id": "n-pic-portrait-and-fashion", "title": "Portrait and fashion", "k": "pic", "group": ""}, {"id": "n-pic-romance", "title": "Romance", "k": "pic", "group": ""}, {"id": "n-vid-african-tales-fulani", "title": "Fulani", "k": "vid", "group": "African tales"}, {"id": "n-vid-african-tales-hausa", "title": "Hausa", "k": "vid", "group": "African tales"}, {"id": "n-vid-african-tales-igbo", "title": "Igbo", "k": "vid", "group": "African tales"}, {"id": "n-vid-african-tales-yoruba", "title": "Yoruba", "k": "vid", "group": "African tales"}, {"id": "n-vid-anime", "title": "Anime", "k": "vid", "group": ""}, {"id": "n-vid-anime-africa", "title": "Africa anime", "k": "vid", "group": "Anime"}, {"id": "n-vid-business", "title": "Business", "k": "vid", "group": ""}, {"id": "n-vid-business-education-and-training", "title": "Education and training prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-events-and-weddings", "title": "Events and weddings prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-fashion", "title": "Fashion prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-fitness-and-wellness", "title": "Fitness and wellness prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-real-estate", "title": "Real estate prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-restaurant-and-food", "title": "Restaurant and food prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-salon-and-beauty", "title": "Salon and beauty prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-business-skincare-and-cosmetics", "title": "Skincare and cosmetics prompts", "k": "vid", "group": "Business"}, {"id": "n-vid-cartoon", "title": "Cartoon", "k": "vid", "group": ""}, {"id": "n-vid-cinematic", "title": "Cinematic", "k": "vid", "group": ""}, {"id": "n-vid-couples-family-and-group", "title": "Couples, family and group", "k": "vid", "group": ""}, {"id": "n-vid-drama", "title": "Drama", "k": "vid", "group": ""}, {"id": "n-vid-gardens-and-golden-years", "title": "Gardens and golden years", "k": "vid", "group": ""}, {"id": "n-vid-kids-and-faith-christian-children", "title": "Christian children", "k": "vid", "group": "Kids and Faith"}, {"id": "n-vid-kids-and-faith-muslim-children", "title": "Muslim children", "k": "vid", "group": "Kids and Faith"}, {"id": "n-vid-portrait-and-fashion", "title": "Portrait and fashion", "k": "vid", "group": ""}, {"id": "n-vid-romance", "title": "Romance", "k": "vid", "group": ""}, {"id": "n-pic-african-cultures-hausa", "title": "Hausa", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-yoruba", "title": "Yoruba", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-igbo", "title": "Igbo", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-fulani", "title": "Fulani", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-kanuri", "title": "Kanuri", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-edo", "title": "Edo (Benin)", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-ashanti", "title": "Ashanti", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-wolof", "title": "Wolof", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-amazigh", "title": "Amazigh (Berber)", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-amhara", "title": "Amhara", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-maasai", "title": "Maasai", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-zulu", "title": "Zulu", "k": "pic", "group": "African cultures"}, {"id": "n-pic-african-cultures-more", "title": "More African cultures", "k": "pic", "group": "African cultures"}];
const SEED = [{"id": "anime-prompts-pic-299", "slug": "anime-prompts-picture", "t": "Anime prompts (picture)", "p": 2.99, "d": "Characters, scenes, vivid colour.", "k": "pic", "n": "Anime", "h": "n-pic-anime", "img": "img-09.jpg", "poster": "", "v": "", "alt": "Anime prompt sample: silver-haired heroine with a teal scarf at sunset"}, {"id": "moonlit-swordsman-pic-299", "slug": "moonlit-swordsman-picture", "t": "Moonlit swordsman (picture)", "p": 2.99, "d": "An anime swordsman with silver hair watches over a moonlit mountain town.", "k": "pic", "n": "Anime", "h": "n-pic-anime", "img": "anime-moonlit-swordsman.jpg", "poster": "", "v": "", "alt": "Moonlit swordsman"}, {"id": "wolf-companion-at-lantern-sunset-pic-299", "slug": "wolf-companion-at-lantern-sunset-picture", "t": "Wolf companion at lantern sunset (picture)", "p": 2.99, "d": "An anime heroine and a white wolf overlook a lantern-lit castle town at sunset.", "k": "pic", "n": "Anime", "h": "n-pic-anime", "img": "anime-wolf-lanterns.jpg", "poster": "", "v": "", "alt": "Wolf companion at lantern sunset"}, {"id": "silver-haired-scout-neon-city-pic-299", "slug": "silver-haired-scout-neon-city-picture", "t": "Silver-haired scout, neon city (picture)", "p": 2.99, "d": "A silver-haired anime character in a teal scarf above a sunset skyline with cherry blossoms.", "k": "pic", "n": "Anime", "h": "n-pic-anime", "img": "anime-silver-scout-city.jpg", "poster": "", "v": "", "alt": "Silver-haired scout, neon city"}, {"id": "anime-pack-of-5-pic-999", "slug": "anime-pack-of-5-picture", "t": "Anime pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Anime", "h": "n-pic-anime", "img": "", "poster": "", "v": "", "alt": "Anime pack of 5 (picture)"}, {"id": "rainy-day-fox-pic-299", "slug": "rainy-day-fox-picture", "t": "Rainy-day fox (picture)", "p": 2.99, "d": "Playful 3D cartoon characters in bright, detailed worlds.", "k": "pic", "n": "Cartoon", "h": "n-pic-cartoon", "img": "img-10.jpg", "poster": "", "v": "", "alt": "Rainy-day fox"}, {"id": "elephant-and-lion-cub-pic-299", "slug": "elephant-and-lion-cub-picture", "t": "Elephant and lion cub (picture)", "p": 2.99, "d": "A baby elephant and a lion cub splash through puddles at sunset.", "k": "pic", "n": "Cartoon", "h": "n-pic-cartoon", "img": "cartoon-elephant-lion.jpg", "poster": "", "v": "", "alt": "Elephant and lion cub"}, {"id": "cartoon-pack-of-5-pic-999", "slug": "cartoon-pack-of-5-picture", "t": "Cartoon pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Cartoon", "h": "n-pic-cartoon", "img": "", "poster": "", "v": "", "alt": "Cartoon pack of 5 (picture)"}, {"id": "storyteller-under-the-baobab-pic-299", "slug": "storyteller-under-the-baobab-picture", "t": "Storyteller under the baobab (picture)", "p": 2.99, "d": "A Hausa elder tells a tale to village children at golden hour.", "k": "pic", "n": "Hausa", "h": "n-pic-african-tales-hausa", "img": "img-11.jpg", "poster": "", "v": "", "alt": "Storyteller under the baobab"}, {"id": "hausa-pack-of-5-pic-999", "slug": "hausa-pack-of-5-picture", "t": "Hausa pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Hausa", "h": "n-pic-african-tales-hausa", "img": "", "poster": "", "v": "", "alt": "Hausa pack of 5 (picture)"}, {"id": "yoruba-picture-prompt-pic-299", "slug": "yoruba-picture-prompt-picture", "t": "Yoruba picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Yoruba", "h": "n-pic-african-tales-yoruba", "img": "", "poster": "", "v": "", "alt": "Yoruba picture prompt (picture)"}, {"id": "yoruba-pack-of-5-pic-999", "slug": "yoruba-pack-of-5-picture", "t": "Yoruba pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Yoruba", "h": "n-pic-african-tales-yoruba", "img": "", "poster": "", "v": "", "alt": "Yoruba pack of 5 (picture)"}, {"id": "igbo-storyteller-at-sunset-pic-299", "slug": "igbo-storyteller-at-sunset-picture", "t": "Igbo storyteller at sunset (picture)", "p": 2.99, "d": "An Igbo elder in a lion-print shirt tells a tale to village children at golden hour.", "k": "pic", "n": "Igbo", "h": "n-pic-african-tales-igbo", "img": "igbo-storyteller.jpg", "poster": "", "v": "", "alt": "Igbo storyteller at sunset"}, {"id": "igbo-pack-of-5-pic-999", "slug": "igbo-pack-of-5-picture", "t": "Igbo pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Igbo", "h": "n-pic-african-tales-igbo", "img": "", "poster": "", "v": "", "alt": "Igbo pack of 5 (picture)"}, {"id": "fulani-storyteller-with-cattle-pic-299", "slug": "fulani-storyteller-with-cattle-picture", "t": "Fulani storyteller with cattle (picture)", "p": 2.99, "d": "A Fulani elder in a white turban tells a story to children beside his cattle at sunset.", "k": "pic", "n": "Fulani", "h": "n-pic-african-tales-fulani", "img": "fulani-storyteller.jpg", "poster": "", "v": "", "alt": "Fulani storyteller with cattle"}, {"id": "fulani-pack-of-5-pic-999", "slug": "fulani-pack-of-5-picture", "t": "Fulani pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Fulani", "h": "n-pic-african-tales-fulani", "img": "", "poster": "", "v": "", "alt": "Fulani pack of 5 (picture)"}, {"id": "learning-the-qur-an-together-pic-299", "slug": "learning-the-qur-an-together-picture", "t": "Learning the Qur’an together (picture)", "p": 2.99, "d": "A mother teaches her children to read the Qur’an in warm window light.", "k": "pic", "n": "Muslim children", "h": "n-pic-kids-and-faith-muslim-children", "img": "kids-quran-family.jpg", "poster": "", "v": "", "alt": "Learning the Qur’an together"}, {"id": "children-learning-to-pray-pic-299", "slug": "children-learning-to-pray-picture", "t": "Children learning to pray (picture)", "p": 2.99, "d": "Cartoon children learning wudu and salah, step by step.", "k": "pic", "n": "Muslim children", "h": "n-pic-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "Children learning to pray (picture)"}, {"id": "kindness-and-good-manners-pic-299", "slug": "kindness-and-good-manners-picture", "t": "Kindness and good manners (picture)", "p": 2.99, "d": "Gentle stories on sharing, honesty and respect.", "k": "pic", "n": "Muslim children", "h": "n-pic-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "Kindness and good manners (picture)"}, {"id": "muslim-children-pack-of-5-pic-999", "slug": "muslim-children-pack-of-5-picture", "t": "Muslim children pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Muslim children", "h": "n-pic-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "Muslim children pack of 5 (picture)"}, {"id": "bible-stories-for-kids-pic-299", "slug": "bible-stories-for-kids-picture", "t": "Bible stories for kids (picture)", "p": 2.99, "d": "A family explores Noah’s Ark and David and Goliath together.", "k": "pic", "n": "Christian children", "h": "n-pic-kids-and-faith-christian-children", "img": "kids-bible-family.jpg", "poster": "", "v": "", "alt": "Bible stories for kids"}, {"id": "prayer-and-grace-for-kids-pic-299", "slug": "prayer-and-grace-for-kids-picture", "t": "Prayer and grace for kids (picture)", "p": 2.99, "d": "Mealtime and bedtime prayer scenes.", "k": "pic", "n": "Christian children", "h": "n-pic-kids-and-faith-christian-children", "img": "", "poster": "", "v": "", "alt": "Prayer and grace for kids (picture)"}, {"id": "christian-children-pack-of-5-pic-999", "slug": "christian-children-pack-of-5-picture", "t": "Christian children pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Christian children", "h": "n-pic-kids-and-faith-christian-children", "img": "", "poster": "", "v": "", "alt": "Christian children pack of 5 (picture)"}, {"id": "rooftop-kiss-at-night-pic-299", "slug": "rooftop-kiss-at-night-picture", "t": "Rooftop kiss at night (picture)", "p": 2.99, "d": "A couple share a romantic moment above a glittering city at night.", "k": "pic", "n": "Romance", "h": "n-pic-romance", "img": "romance-rooftop-kiss.jpg", "poster": "", "v": "", "alt": "Rooftop kiss at night"}, {"id": "romance-pack-of-5-pic-999", "slug": "romance-pack-of-5-picture", "t": "Romance pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Romance", "h": "n-pic-romance", "img": "", "poster": "", "v": "", "alt": "Romance pack of 5 (picture)"}, {"id": "traditional-wedding-couple-pic-299", "slug": "traditional-wedding-couple-picture", "t": "Traditional wedding couple (picture)", "p": 2.99, "d": "Elegant cream and gold Hausa wedding attire.", "k": "pic", "n": "Couples, family and group", "h": "n-pic-couples-family-and-group", "img": "img-13.jpg", "poster": "", "v": "", "alt": "Traditional wedding couple"}, {"id": "three-generation-family-portrait-pic-299", "slug": "three-generation-family-portrait-picture", "t": "Three-generation family portrait (picture)", "p": 2.99, "d": "Grandparents, parents and children in a warm studio portrait.", "k": "pic", "n": "Couples, family and group", "h": "n-pic-couples-family-and-group", "img": "family-three-generations.jpg", "poster": "", "v": "", "alt": "Three-generation family portrait"}, {"id": "wedding-couple-lace-and-roses-pic-299", "slug": "wedding-couple-lace-and-roses-picture", "t": "Wedding couple, lace and roses (picture)", "p": 2.99, "d": "A romantic wedding portrait in soft candlelight.", "k": "pic", "n": "Couples, family and group", "h": "n-pic-couples-family-and-group", "img": "img-12.jpg", "poster": "", "v": "", "alt": "Wedding couple, lace and roses"}, {"id": "couples-family-and-group-pack-of-5-pic-999", "slug": "couples-family-and-group-pack-of-5-picture", "t": "Couples, family and group pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Couples, family and group", "h": "n-pic-couples-family-and-group", "img": "", "poster": "", "v": "", "alt": "Couples, family and group pack of 5 (picture)"}, {"id": "ace-of-hearts-breakthrough-pic-299", "slug": "ace-of-hearts-breakthrough-picture", "t": "Ace of hearts breakthrough (picture)", "p": 2.99, "d": "A woman breaks out of a giant playing card amid glowing hearts and casino chips.", "k": "pic", "n": "Cinematic", "h": "n-pic-cinematic", "img": "ace-of-hearts.jpg", "poster": "", "v": "", "alt": "Ace of hearts breakthrough"}, {"id": "cinematic-pack-of-5-pic-999", "slug": "cinematic-pack-of-5-picture", "t": "Cinematic pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Cinematic", "h": "n-pic-cinematic", "img": "", "poster": "", "v": "", "alt": "Cinematic pack of 5 (picture)"}, {"id": "fedora-and-sunglasses-portrait-pic-299", "slug": "fedora-and-sunglasses-portrait-picture", "t": "Fedora and sunglasses portrait (picture)", "p": 2.99, "d": "A sharp studio portrait with a fedora, tinted glasses and a striped tie.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "portrait-fedora.jpg", "poster": "", "v": "", "alt": "Fedora and sunglasses portrait"}, {"id": "portrait-and-fashion-pic-299", "slug": "portrait-and-fashion-picture", "t": "Portrait and fashion (picture)", "p": 2.99, "d": "Window-light profile, Ivory coat and more.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "img-14.jpg", "poster": "", "v": "", "alt": "Fashion prompt sample"}, {"id": "fire-and-water-portrait-pic-299", "slug": "fire-and-water-portrait-picture", "t": "Fire and water portrait (picture)", "p": 2.99, "d": "A dramatic portrait split between flowing water and glowing embers.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "portrait-fire-water.jpg", "poster": "", "v": "", "alt": "Fire and water portrait"}, {"id": "autumn-rain-red-sweater-pic-299", "slug": "autumn-rain-red-sweater-picture", "t": "Autumn rain, red sweater (picture)", "p": 2.99, "d": "A woman in a red knit sweater holds a clear umbrella among autumn leaves.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "autumn-rain-red-sweater.jpg", "poster": "", "v": "", "alt": "Autumn rain, red sweater"}, {"id": "smoke-and-aviators-portrait-pic-299", "slug": "smoke-and-aviators-portrait-picture", "t": "Smoke and aviators portrait (picture)", "p": 2.99, "d": "A confident studio portrait in a black blazer and aviator sunglasses, framed by smoke.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "smoke-aviators.jpg", "poster": "", "v": "", "alt": "Smoke and aviators portrait"}, {"id": "cozy-teddy-bear-portrait-pic-299", "slug": "cozy-teddy-bear-portrait-picture", "t": "Cozy teddy bear portrait (picture)", "p": 2.99, "d": "A woman in a green knit sweater and soft scarf rests beside a giant teddy bear.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "teddy-bear-portrait.jpg", "poster": "", "v": "", "alt": "Cozy teddy bear portrait"}, {"id": "portrait-and-fashion-pack-of-5-pic-999", "slug": "portrait-and-fashion-pack-of-5-picture", "t": "Portrait and fashion pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Portrait and fashion", "h": "n-pic-portrait-and-fashion", "img": "", "poster": "", "v": "", "alt": "Portrait and fashion pack of 5 (picture)"}, {"id": "business-and-advert-pic-399", "slug": "business-and-advert-picture", "t": "Business and advert (picture)", "p": 3.99, "d": "Dusk cafe interior and more brand visuals.", "k": "pic", "n": "Business", "h": "n-pic-business", "img": "img-15.jpg", "poster": "", "v": "", "alt": "Business prompt sample"}, {"id": "business-pack-of-5-pic-999", "slug": "business-pack-of-5-picture", "t": "Business pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Business", "h": "n-pic-business", "img": "", "poster": "", "v": "", "alt": "Business pack of 5 (picture)"}, {"id": "modest-abaya-marble-hall-pic-299", "slug": "modest-abaya-marble-hall-picture", "t": "Modest abaya, marble hall (picture)", "p": 2.99, "d": "Flowing cream abaya in a grand marble hall.", "k": "pic", "n": "Fashion prompts", "h": "n-pic-business-fashion", "img": "img-16.jpg", "poster": "", "v": "", "alt": "Modest abaya, marble hall"}, {"id": "modest-abaya-studio-light-pic-299", "slug": "modest-abaya-studio-light-picture", "t": "Modest abaya, studio light (picture)", "p": 2.99, "d": "Modest fashion in bold daylight and shadow.", "k": "pic", "n": "Fashion prompts", "h": "n-pic-business-fashion", "img": "img-17.jpg", "poster": "", "v": "", "alt": "Modest abaya, studio light"}, {"id": "ivory-cape-jumpsuit-pic-299", "slug": "ivory-cape-jumpsuit-picture", "t": "Ivory cape jumpsuit (picture)", "p": 2.99, "d": "A tailored jumpsuit with a sweeping cape.", "k": "pic", "n": "Fashion prompts", "h": "n-pic-business-fashion", "img": "img-18.jpg", "poster": "", "v": "", "alt": "Ivory cape jumpsuit"}, {"id": "couture-runway-gown-pic-299", "slug": "couture-runway-gown-picture", "t": "Couture runway gown (picture)", "p": 2.99, "d": "A satin couture gown on a spotlit runway.", "k": "pic", "n": "Fashion prompts", "h": "n-pic-business-fashion", "img": "img-19.jpg", "poster": "", "v": "", "alt": "Couture runway gown"}, {"id": "golden-couture-gown-pic-299", "slug": "golden-couture-gown-picture", "t": "Golden couture gown (picture)", "p": 2.99, "d": "A sculptural gold pleated gown in dramatic studio light.", "k": "pic", "n": "Fashion", "h": "n-pic-business-fashion", "img": "golden-couture-gown.jpg", "poster": "", "v": "", "alt": "Golden couture gown"}, {"id": "fashion-pack-of-5-pic-999", "slug": "fashion-pack-of-5-picture", "t": "Fashion pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Fashion prompts", "h": "n-pic-business-fashion", "img": "", "poster": "", "v": "", "alt": "Fashion pack of 5 (picture)"}, {"id": "salon-and-beauty-picture-prompt-pic-299", "slug": "salon-and-beauty-picture-prompt-picture", "t": "Salon and beauty picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Salon and beauty prompts", "h": "n-pic-business-salon-and-beauty", "img": "", "poster": "", "v": "", "alt": "Salon and beauty picture prompt (picture)"}, {"id": "salon-and-beauty-pack-of-5-pic-999", "slug": "salon-and-beauty-pack-of-5-picture", "t": "Salon and beauty pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Salon and beauty prompts", "h": "n-pic-business-salon-and-beauty", "img": "", "poster": "", "v": "", "alt": "Salon and beauty pack of 5 (picture)"}, {"id": "restaurant-and-food-picture-prompt-pic-299", "slug": "restaurant-and-food-picture-prompt-picture", "t": "Restaurant and food picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Restaurant and food prompts", "h": "n-pic-business-restaurant-and-food", "img": "", "poster": "", "v": "", "alt": "Restaurant and food picture prompt (picture)"}, {"id": "restaurant-and-food-pack-of-5-pic-999", "slug": "restaurant-and-food-pack-of-5-picture", "t": "Restaurant and food pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Restaurant and food prompts", "h": "n-pic-business-restaurant-and-food", "img": "", "poster": "", "v": "", "alt": "Restaurant and food pack of 5 (picture)"}, {"id": "real-estate-picture-prompt-pic-299", "slug": "real-estate-picture-prompt-picture", "t": "Real estate picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Real estate prompts", "h": "n-pic-business-real-estate", "img": "", "poster": "", "v": "", "alt": "Real estate picture prompt (picture)"}, {"id": "real-estate-pack-of-5-pic-999", "slug": "real-estate-pack-of-5-picture", "t": "Real estate pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Real estate prompts", "h": "n-pic-business-real-estate", "img": "", "poster": "", "v": "", "alt": "Real estate pack of 5 (picture)"}, {"id": "skincare-and-cosmetics-picture-prompt-pic-299", "slug": "skincare-and-cosmetics-picture-prompt-picture", "t": "Skincare and cosmetics picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Skincare and cosmetics prompts", "h": "n-pic-business-skincare-and-cosmetics", "img": "", "poster": "", "v": "", "alt": "Skincare and cosmetics picture prompt (picture)"}, {"id": "skincare-and-cosmetics-pack-of-5-pic-999", "slug": "skincare-and-cosmetics-pack-of-5-picture", "t": "Skincare and cosmetics pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Skincare and cosmetics prompts", "h": "n-pic-business-skincare-and-cosmetics", "img": "", "poster": "", "v": "", "alt": "Skincare and cosmetics pack of 5 (picture)"}, {"id": "events-and-weddings-picture-prompt-pic-299", "slug": "events-and-weddings-picture-prompt-picture", "t": "Events and weddings picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Events and weddings prompts", "h": "n-pic-business-events-and-weddings", "img": "", "poster": "", "v": "", "alt": "Events and weddings picture prompt (picture)"}, {"id": "events-and-weddings-pack-of-5-pic-999", "slug": "events-and-weddings-pack-of-5-picture", "t": "Events and weddings pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Events and weddings prompts", "h": "n-pic-business-events-and-weddings", "img": "", "poster": "", "v": "", "alt": "Events and weddings pack of 5 (picture)"}, {"id": "fitness-and-wellness-picture-prompt-pic-299", "slug": "fitness-and-wellness-picture-prompt-picture", "t": "Fitness and wellness picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Fitness and wellness prompts", "h": "n-pic-business-fitness-and-wellness", "img": "", "poster": "", "v": "", "alt": "Fitness and wellness picture prompt (picture)"}, {"id": "fitness-and-wellness-pack-of-5-pic-999", "slug": "fitness-and-wellness-pack-of-5-picture", "t": "Fitness and wellness pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Fitness and wellness prompts", "h": "n-pic-business-fitness-and-wellness", "img": "", "poster": "", "v": "", "alt": "Fitness and wellness pack of 5 (picture)"}, {"id": "education-and-training-picture-prompt-pic-299", "slug": "education-and-training-picture-prompt-picture", "t": "Education and training picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Education and training prompts", "h": "n-pic-business-education-and-training", "img": "", "poster": "", "v": "", "alt": "Education and training picture prompt (picture)"}, {"id": "education-and-training-pack-of-5-pic-999", "slug": "education-and-training-pack-of-5-picture", "t": "Education and training pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Education and training prompts", "h": "n-pic-business-education-and-training", "img": "", "poster": "", "v": "", "alt": "Education and training pack of 5 (picture)"}, {"id": "drama-picture-prompt-pic-299", "slug": "drama-picture-prompt-picture", "t": "Drama picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Drama", "h": "n-pic-drama", "img": "", "poster": "", "v": "", "alt": "Drama picture prompt (picture)"}, {"id": "drama-pack-of-5-pic-999", "slug": "drama-pack-of-5-picture", "t": "Drama pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Drama", "h": "n-pic-drama", "img": "", "poster": "", "v": "", "alt": "Drama pack of 5 (picture)"}, {"id": "gardens-and-golden-years-picture-prompt-pic-299", "slug": "gardens-and-golden-years-picture-prompt-picture", "t": "Gardens and golden years picture prompt (picture)", "p": 2.99, "d": "One ready-to-use picture prompt.", "k": "pic", "n": "Gardens and golden years", "h": "n-pic-gardens-and-golden-years", "img": "", "poster": "", "v": "", "alt": "Gardens and golden years picture prompt (picture)"}, {"id": "gardens-and-golden-years-pack-of-5-pic-999", "slug": "gardens-and-golden-years-pack-of-5-picture", "t": "Gardens and golden years pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Gardens and golden years", "h": "n-pic-gardens-and-golden-years", "img": "", "poster": "", "v": "", "alt": "Gardens and golden years pack of 5 (picture)"}, {"id": "starter-bundle-pic-999", "slug": "starter-bundle-picture", "t": "Starter bundle (picture)", "p": 9.99, "d": "Starter creative bundle, sold together.", "k": "pic", "n": "Bundles", "h": "n-pic-bundles", "img": "img-20.jpg", "poster": "", "v": "", "alt": "Starter bundle cover"}, {"id": "bundles-pack-of-5-pic-999", "slug": "bundles-pack-of-5-picture", "t": "Bundles pack of 5 (picture)", "p": 9.99, "d": "Five related picture prompts at a better price.", "k": "pic", "n": "Bundles", "h": "n-pic-bundles", "img": "", "poster": "", "v": "", "alt": "Bundles pack of 5 (picture)"}, {"id": "anime-video-prompts-vid-499", "slug": "anime-video-prompts-video", "t": "Anime video prompts (video)", "p": 4.99, "d": "Action, emotion and motion.", "k": "vid", "n": "Anime", "h": "n-vid-anime", "img": "", "poster": "p-anime.jpg", "v": "anime.mp4", "alt": "Anime video prompts"}, {"id": "anime-pack-of-5-vid-1499", "slug": "anime-pack-of-5-video", "t": "Anime pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Anime", "h": "n-vid-anime", "img": "", "poster": "", "v": "", "alt": "Anime pack of 5 (video)"}, {"id": "rainy-day-fox-animated-vid-499", "slug": "rainy-day-fox-animated-video", "t": "Rainy-day fox, animated (video)", "p": 4.99, "d": "A cartoon fox and a bluebird splash through a village street.", "k": "vid", "n": "Cartoon", "h": "n-vid-cartoon", "img": "", "poster": "p-fox.jpg", "v": "fox.mp4", "alt": "Rainy-day fox, animated"}, {"id": "cartoon-pack-of-5-vid-1499", "slug": "cartoon-pack-of-5-video", "t": "Cartoon pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Cartoon", "h": "n-vid-cartoon", "img": "", "poster": "", "v": "", "alt": "Cartoon pack of 5 (video)"}, {"id": "hausa-video-prompt-vid-499", "slug": "hausa-video-prompt-video", "t": "Hausa video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Hausa", "h": "n-vid-african-tales-hausa", "img": "", "poster": "", "v": "", "alt": "Hausa video prompt (video)"}, {"id": "hausa-pack-of-5-vid-1499", "slug": "hausa-pack-of-5-video", "t": "Hausa pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Hausa", "h": "n-vid-african-tales-hausa", "img": "", "poster": "", "v": "", "alt": "Hausa pack of 5 (video)"}, {"id": "yoruba-video-prompt-vid-499", "slug": "yoruba-video-prompt-video", "t": "Yoruba video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Yoruba", "h": "n-vid-african-tales-yoruba", "img": "", "poster": "", "v": "", "alt": "Yoruba video prompt (video)"}, {"id": "yoruba-pack-of-5-vid-1499", "slug": "yoruba-pack-of-5-video", "t": "Yoruba pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Yoruba", "h": "n-vid-african-tales-yoruba", "img": "", "poster": "", "v": "", "alt": "Yoruba pack of 5 (video)"}, {"id": "igbo-video-prompt-vid-499", "slug": "igbo-video-prompt-video", "t": "Igbo video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Igbo", "h": "n-vid-african-tales-igbo", "img": "", "poster": "", "v": "", "alt": "Igbo video prompt (video)"}, {"id": "igbo-pack-of-5-vid-1499", "slug": "igbo-pack-of-5-video", "t": "Igbo pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Igbo", "h": "n-vid-african-tales-igbo", "img": "", "poster": "", "v": "", "alt": "Igbo pack of 5 (video)"}, {"id": "fulani-video-prompt-vid-499", "slug": "fulani-video-prompt-video", "t": "Fulani video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Fulani", "h": "n-vid-african-tales-fulani", "img": "", "poster": "", "v": "", "alt": "Fulani video prompt (video)"}, {"id": "fulani-pack-of-5-vid-1499", "slug": "fulani-pack-of-5-video", "t": "Fulani pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Fulani", "h": "n-vid-african-tales-fulani", "img": "", "poster": "", "v": "", "alt": "Fulani pack of 5 (video)"}, {"id": "how-children-pray-animated-vid-499", "slug": "how-children-pray-animated-video", "t": "How children pray, animated (video)", "p": 4.99, "d": "Short clips showing the steps of prayer.", "k": "vid", "n": "Muslim children", "h": "n-vid-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "How children pray, animated (video)"}, {"id": "bismillah-and-daily-duas-vid-499", "slug": "bismillah-and-daily-duas-video", "t": "Bismillah and daily duas (video)", "p": 4.99, "d": "Everyday moments: eating, sleeping, greeting.", "k": "vid", "n": "Muslim children", "h": "n-vid-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "Bismillah and daily duas (video)"}, {"id": "muslim-children-pack-of-5-vid-1499", "slug": "muslim-children-pack-of-5-video", "t": "Muslim children pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Muslim children", "h": "n-vid-kids-and-faith-muslim-children", "img": "", "poster": "", "v": "", "alt": "Muslim children pack of 5 (video)"}, {"id": "bible-story-animations-vid-499", "slug": "bible-story-animations-video", "t": "Bible story animations (video)", "p": 4.99, "d": "Short, gentle story clips.", "k": "vid", "n": "Christian children", "h": "n-vid-kids-and-faith-christian-children", "img": "", "poster": "", "v": "", "alt": "Bible story animations (video)"}, {"id": "sunday-school-stories-vid-499", "slug": "sunday-school-stories-video", "t": "Sunday school stories (video)", "p": 4.99, "d": "Songs, lessons and moral tales.", "k": "vid", "n": "Christian children", "h": "n-vid-kids-and-faith-christian-children", "img": "", "poster": "", "v": "", "alt": "Sunday school stories (video)"}, {"id": "christian-children-pack-of-5-vid-1499", "slug": "christian-children-pack-of-5-video", "t": "Christian children pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Christian children", "h": "n-vid-kids-and-faith-christian-children", "img": "", "poster": "", "v": "", "alt": "Christian children pack of 5 (video)"}, {"id": "romance-video-prompt-vid-499", "slug": "romance-video-prompt-video", "t": "Romance video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Romance", "h": "n-vid-romance", "img": "", "poster": "", "v": "", "alt": "Romance video prompt (video)"}, {"id": "romance-pack-of-5-vid-1499", "slug": "romance-pack-of-5-video", "t": "Romance pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Romance", "h": "n-vid-romance", "img": "", "poster": "", "v": "", "alt": "Romance pack of 5 (video)"}, {"id": "couples-family-and-group-video-prompt-vid-499", "slug": "couples-family-and-group-video-prompt-video", "t": "Couples, family and group video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Couples, family and group", "h": "n-vid-couples-family-and-group", "img": "", "poster": "", "v": "", "alt": "Couples, family and group video prompt (video)"}, {"id": "couples-family-and-group-pack-of-5-vid-1499", "slug": "couples-family-and-group-pack-of-5-video", "t": "Couples, family and group pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Couples, family and group", "h": "n-vid-couples-family-and-group", "img": "", "poster": "", "v": "", "alt": "Couples, family and group pack of 5 (video)"}, {"id": "cinematic-scenes-vid-499", "slug": "cinematic-scenes-video", "t": "Cinematic scenes (video)", "p": 4.99, "d": "Story moments with camera moves.", "k": "vid", "n": "Cinematic", "h": "n-vid-cinematic", "img": "", "poster": "p-cinematic.jpg", "v": "cinematic.mp4", "alt": "Cinematic scenes"}, {"id": "cinematic-pack-of-5-vid-1499", "slug": "cinematic-pack-of-5-video", "t": "Cinematic pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Cinematic", "h": "n-vid-cinematic", "img": "", "poster": "", "v": "", "alt": "Cinematic pack of 5 (video)"}, {"id": "modest-abaya-walk-vid-499", "slug": "modest-abaya-walk-video", "t": "Modest abaya walk (video)", "p": 4.99, "d": "A model glides through an arched marble hall.", "k": "vid", "n": "Portrait and fashion", "h": "n-vid-portrait-and-fashion", "img": "", "poster": "p-abaya.jpg", "v": "abaya.mp4", "alt": "Modest abaya walk"}, {"id": "portrait-and-fashion-pack-of-5-vid-1499", "slug": "portrait-and-fashion-pack-of-5-video", "t": "Portrait and fashion pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Portrait and fashion", "h": "n-vid-portrait-and-fashion", "img": "", "poster": "", "v": "", "alt": "Portrait and fashion pack of 5 (video)"}, {"id": "adverts-and-promos-vid-499", "slug": "adverts-and-promos-video", "t": "Adverts and promos (video)", "p": 4.99, "d": "Skincare, beauty and brand adverts that sell.", "k": "vid", "n": "Business", "h": "n-vid-business", "img": "", "poster": "p-advert.jpg", "v": "advert.mp4", "alt": "Adverts and promos"}, {"id": "business-pack-of-5-vid-1499", "slug": "business-pack-of-5-video", "t": "Business pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Business", "h": "n-vid-business", "img": "", "poster": "", "v": "", "alt": "Business pack of 5 (video)"}, {"id": "couture-runway-walk-vid-499", "slug": "couture-runway-walk-video", "t": "Couture runway walk (video)", "p": 4.99, "d": "A runway gown in motion, with the audience behind.", "k": "vid", "n": "Fashion prompts", "h": "n-vid-business-fashion", "img": "", "poster": "p-runway.jpg", "v": "runway.mp4", "alt": "Couture runway walk"}, {"id": "fashion-pack-of-5-vid-1499", "slug": "fashion-pack-of-5-video", "t": "Fashion pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Fashion prompts", "h": "n-vid-business-fashion", "img": "", "poster": "", "v": "", "alt": "Fashion pack of 5 (video)"}, {"id": "salon-and-beauty-video-prompt-vid-499", "slug": "salon-and-beauty-video-prompt-video", "t": "Salon and beauty video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Salon and beauty prompts", "h": "n-vid-business-salon-and-beauty", "img": "", "poster": "", "v": "", "alt": "Salon and beauty video prompt (video)"}, {"id": "salon-and-beauty-pack-of-5-vid-1499", "slug": "salon-and-beauty-pack-of-5-video", "t": "Salon and beauty pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Salon and beauty prompts", "h": "n-vid-business-salon-and-beauty", "img": "", "poster": "", "v": "", "alt": "Salon and beauty pack of 5 (video)"}, {"id": "restaurant-and-food-video-prompt-vid-499", "slug": "restaurant-and-food-video-prompt-video", "t": "Restaurant and food video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Restaurant and food prompts", "h": "n-vid-business-restaurant-and-food", "img": "", "poster": "", "v": "", "alt": "Restaurant and food video prompt (video)"}, {"id": "restaurant-and-food-pack-of-5-vid-1499", "slug": "restaurant-and-food-pack-of-5-video", "t": "Restaurant and food pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Restaurant and food prompts", "h": "n-vid-business-restaurant-and-food", "img": "", "poster": "", "v": "", "alt": "Restaurant and food pack of 5 (video)"}, {"id": "real-estate-video-prompt-vid-499", "slug": "real-estate-video-prompt-video", "t": "Real estate video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Real estate prompts", "h": "n-vid-business-real-estate", "img": "", "poster": "", "v": "", "alt": "Real estate video prompt (video)"}, {"id": "real-estate-pack-of-5-vid-1499", "slug": "real-estate-pack-of-5-video", "t": "Real estate pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Real estate prompts", "h": "n-vid-business-real-estate", "img": "", "poster": "", "v": "", "alt": "Real estate pack of 5 (video)"}, {"id": "skincare-and-cosmetics-video-prompt-vid-499", "slug": "skincare-and-cosmetics-video-prompt-video", "t": "Skincare and cosmetics video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Skincare and cosmetics prompts", "h": "n-vid-business-skincare-and-cosmetics", "img": "", "poster": "", "v": "", "alt": "Skincare and cosmetics video prompt (video)"}, {"id": "skincare-and-cosmetics-pack-of-5-vid-1499", "slug": "skincare-and-cosmetics-pack-of-5-video", "t": "Skincare and cosmetics pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Skincare and cosmetics prompts", "h": "n-vid-business-skincare-and-cosmetics", "img": "", "poster": "", "v": "", "alt": "Skincare and cosmetics pack of 5 (video)"}, {"id": "events-and-weddings-video-prompt-vid-499", "slug": "events-and-weddings-video-prompt-video", "t": "Events and weddings video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Events and weddings prompts", "h": "n-vid-business-events-and-weddings", "img": "", "poster": "", "v": "", "alt": "Events and weddings video prompt (video)"}, {"id": "events-and-weddings-pack-of-5-vid-1499", "slug": "events-and-weddings-pack-of-5-video", "t": "Events and weddings pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Events and weddings prompts", "h": "n-vid-business-events-and-weddings", "img": "", "poster": "", "v": "", "alt": "Events and weddings pack of 5 (video)"}, {"id": "fitness-and-wellness-video-prompt-vid-499", "slug": "fitness-and-wellness-video-prompt-video", "t": "Fitness and wellness video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Fitness and wellness prompts", "h": "n-vid-business-fitness-and-wellness", "img": "", "poster": "", "v": "", "alt": "Fitness and wellness video prompt (video)"}, {"id": "fitness-and-wellness-pack-of-5-vid-1499", "slug": "fitness-and-wellness-pack-of-5-video", "t": "Fitness and wellness pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Fitness and wellness prompts", "h": "n-vid-business-fitness-and-wellness", "img": "", "poster": "", "v": "", "alt": "Fitness and wellness pack of 5 (video)"}, {"id": "education-and-training-video-prompt-vid-499", "slug": "education-and-training-video-prompt-video", "t": "Education and training video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Education and training prompts", "h": "n-vid-business-education-and-training", "img": "", "poster": "", "v": "", "alt": "Education and training video prompt (video)"}, {"id": "education-and-training-pack-of-5-vid-1499", "slug": "education-and-training-pack-of-5-video", "t": "Education and training pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Education and training prompts", "h": "n-vid-business-education-and-training", "img": "", "poster": "", "v": "", "alt": "Education and training pack of 5 (video)"}, {"id": "drama-and-short-film-vid-499", "slug": "drama-and-short-film-video", "t": "Drama and short film (video)", "p": 4.99, "d": "Moody, character-led scenes.", "k": "vid", "n": "Drama", "h": "n-vid-drama", "img": "", "poster": "p-drama.jpg", "v": "drama.mp4", "alt": "Drama and short film"}, {"id": "drama-pack-of-5-vid-1499", "slug": "drama-pack-of-5-video", "t": "Drama pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Drama", "h": "n-vid-drama", "img": "", "poster": "", "v": "", "alt": "Drama pack of 5 (video)"}, {"id": "gardens-and-golden-years-video-prompt-vid-499", "slug": "gardens-and-golden-years-video-prompt-video", "t": "Gardens and golden years video prompt (video)", "p": 4.99, "d": "One ready-to-use video prompt.", "k": "vid", "n": "Gardens and golden years", "h": "n-vid-gardens-and-golden-years", "img": "", "poster": "", "v": "", "alt": "Gardens and golden years video prompt (video)"}, {"id": "gardens-and-golden-years-pack-of-5-vid-1499", "slug": "gardens-and-golden-years-pack-of-5-video", "t": "Gardens and golden years pack of 5 (video)", "p": 14.99, "d": "Five related video prompts at a better price.", "k": "vid", "n": "Gardens and golden years", "h": "n-vid-gardens-and-golden-years", "img": "", "poster": "", "v": "", "alt": "Gardens and golden years pack of 5 (video)"}, {"id": "rooftop-sunset-braided-girl-pic-299", "slug": "rooftop-sunset-braided-girl-picture", "t": "Rooftop sunset, braided girl (picture)", "p": 2.99, "d": "A stylish anime-style portrait with braids, set above a city at sunset.", "k": "pic", "n": "Africa anime", "h": "n-pic-anime-africa", "img": "anime-rooftop-braids.jpg", "poster": "", "v": "", "alt": "Rooftop sunset, braided girl"}, {"id": "african-print-gown-and-gele-pic-299", "slug": "african-print-gown-and-gele-picture", "t": "African print gown and gele (picture)", "p": 2.99, "d": "An elegant African print gown with a matching head wrap in a warm interior.", "k": "pic", "n": "Africa anime", "h": "n-pic-anime-africa", "img": "africa-print-gown-room.jpg", "poster": "", "v": "", "alt": "African print gown and gele"}, {"id": "african-print-portrait-at-sunset-pic-299", "slug": "african-print-portrait-at-sunset-picture", "t": "African print portrait at sunset (picture)", "p": 2.99, "d": "A seated portrait in bold African print with a sunset valley behind.", "k": "pic", "n": "Africa anime", "h": "n-pic-anime-africa", "img": "africa-print-sunset.jpg", "poster": "", "v": "", "alt": "African print portrait at sunset"}, {"id": "hausa-man-in-a-black-babban-riga-pic-299", "slug": "hausa-man-in-a-black-babban-riga-picture", "t": "Hausa man in a black babban riga (picture)", "p": 2.99, "d": "A man in a black embroidered babban riga stands before a mud-brick mosque.", "k": "pic", "n": "Africa anime", "h": "n-pic-anime-africa", "img": "hausa-black-babban-riga.jpg", "poster": "", "v": "", "alt": "Hausa man in a black babban riga"}, {"id": "africa-anime-picture-pack-of-5-pic-999", "slug": "africa-anime-picture-pack-of-5-picture", "t": "Africa anime picture pack of 5 (picture)", "p": 9.99, "d": "Five related prompts at a better price.", "k": "pic", "n": "Africa anime", "h": "n-pic-anime-africa", "img": "", "poster": "", "v": "", "alt": "Africa anime picture pack of 5 (picture)"}, {"id": "africa-anime-video-prompt-vid-499", "slug": "africa-anime-video-prompt-video", "t": "Africa anime video prompt (video)", "p": 4.99, "d": "One cute, funny Africa anime video prompt.", "k": "vid", "n": "Africa anime", "h": "n-vid-anime-africa", "img": "", "poster": "", "v": "", "alt": "Africa anime video prompt (video)"}, {"id": "africa-anime-video-pack-of-5-vid-1499", "slug": "africa-anime-video-pack-of-5-video", "t": "Africa anime video pack of 5 (video)", "p": 14.99, "d": "Five related prompts at a better price.", "k": "vid", "n": "Africa anime", "h": "n-vid-anime-africa", "img": "", "poster": "", "v": "", "alt": "Africa anime video pack of 5 (video)"}];
const HUBBYID = new Map(HUBS.map((h) => [h.id, h]));

const enc = new TextEncoder();
const json = (d, s = 200, h = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...h } });
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const rand = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function hmac(secret, msg, algo = 'SHA-256') {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: algo }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
function safeEq(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const validEmail = (e) => e.length <= 254 && /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e);
const round2 = (n) => Math.round(n * 100) / 100;
async function readJSON(request, max = 20000) {
  const t = await request.text();
  if (t.length > max) throw Object.assign(new Error('too large'), { status: 413 });
  try { return JSON.parse(t || '{}'); } catch { throw Object.assign(new Error('bad json'), { status: 400 }); }
}
const ipHash = async (req, env) => (await sha256((env.RATE_SALT || 'ibj') + (req.headers.get('CF-Connecting-IP') || '0.0.0.0'))).slice(0, 24);

// Fixed-window rate limiter stored in D1.
async function limit(env, key, max, windowSec) {
  const win = Math.floor(Date.now() / 1000 / windowSec);
  const k = key + ':' + win;
  await env.DB.prepare('INSERT INTO rate_limits(k,n,exp) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1').bind(k, (win + 2) * windowSec).run();
  const r = await env.DB.prepare('SELECT n FROM rate_limits WHERE k=?').bind(k).first();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM rate_limits WHERE exp<?').bind(Math.floor(Date.now() / 1000)).run();
  return (r?.n || 0) <= max;
}

// ---------- Exchange rate (server side, cached in D1) ----------
async function getRate(env) {
  const now = Date.now();
  const row = await env.DB.prepare("SELECT v,at FROM kv WHERE k='usd_ngn'").first();
  if (row && now - row.at < 3600e3) return { ngn: row.v, at: row.at, src: 'cache' };
  const save = async (v, src) => {
    await env.DB.prepare("INSERT INTO kv(k,v,at) VALUES('usd_ngn',?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v,at=excluded.at").bind(v, now).run();
    return { ngn: v, at: now, src };
  };
  const ok = (v) => typeof v === 'number' && isFinite(v) && v > 100 && v < 20000;
  try {
    const d = await (await fetch('https://open.er-api.com/v6/latest/USD')).json();
    if (d && d.result === 'success' && ok(d.rates?.NGN)) return await save(d.rates.NGN, 'exchangerate-api');
  } catch {}
  try {
    const d = await (await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json')).json();
    if (ok(d?.usd?.ngn)) return await save(d.usd.ngn, 'currency-api');
  } catch {}
  if (row && now - row.at < 48 * 3600e3) return { ngn: row.v, at: row.at, src: 'stale' };
  return null;
}
// Rounding policy: each item is rounded UP to the next 10 naira, then the items are added.
const ngnFor = (usd, rate, marginPct = 0) => Math.ceil((usd * rate * (1 + marginPct / 100)) / 10) * 10;
// ---- Payment currency -------------------------------------------------------------------------------
// New orders are charged in US dollars (set CHECKOUT_CURRENCY=NGN in Cloudflare to go back to naira without a code change).
// A USD order is stored with ngn_kobo = 0 and rate = 1 (a real naira rate is always above 100), so every older
// naira order keeps working and keeps its record exactly as it was. The amount charged is always worked out on the server.
const checkoutCurrency = (env) => (String(env.CHECKOUT_CURRENCY || 'USD').toUpperCase() === 'NGN' ? 'NGN' : 'USD');
const usdCents = (usd) => Math.round(Number(usd) * 100);
const chargeOf = (o) => (Number(o.rate) === 1 && !Number(o.ngn_kobo) ? { currency: 'USD', minor: usdCents(o.usd_total) } : { currency: 'NGN', minor: Number(o.ngn_kobo) });

// ---------- Payments ----------
async function getOrder(env, ref) {
  if (!/^IBJ-[a-f0-9]{32}$/.test(ref)) return null;
  return await env.DB.prepare('SELECT * FROM orders WHERE ref=?').bind(ref).first();
}
async function paystackVerify(env, ref) {
  const r = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(ref), { headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY } });
  const d = await r.json().catch(() => null);
  return r.ok && d && d.status ? d.data : null;
}
function checkTx(order, tx) {
  if (!tx) return 'no_tx';
  if (tx.reference !== order.ref) return 'reference_mismatch';
  const want = chargeOf(order);
  if (tx.currency !== want.currency) return 'currency_not_' + want.currency.toLowerCase();
  if (Number(tx.amount) !== want.minor) return 'amount_mismatch';
  const mo = tx.metadata && tx.metadata.order_ref;
  if (mo && mo !== order.ref) return 'order_mismatch';
  return tx.status === 'success' ? 'ok' : 'status:' + tx.status;
}
// ---------- Finance: member discounts, the revenue split, cash flow and your own spending records ----------
const FIN_BUCKETS = [['owner', 'You (owner)'], ['team', 'Team fund'], ['ops', 'Operations'], ['growth', 'Growth and ads'], ['reserve', 'Reserve'], ['tax', 'Tax set-aside'], ['content', 'New content']];
const FIN_DEFAULT = { discounts: { classic: 0, futuristic: 5, royal: 10, favorite: 15 }, split: { owner: 30, team: 25, ops: 15, growth: 10, reserve: 10, tax: 5, content: 5 }, feePct: 3.9 };
const FIN_PERKS = { classic: ['IBJer ID card and Vault', 'Referral earnings'], futuristic: ['5% off prompts, stories, packs and novels (automatic)', 'New items 24 hours early (coming)'], royal: ['10% off (automatic)', 'New items early (coming)', 'One free prompt a month (coming)'], favorite: ['15% off (automatic)', 'New items early (coming)', 'A free prompt pack each month (coming)', 'Priority on custom requests (coming)', '5% off services (coming)'] };
async function getFin(env) {
  try {
    const r = await env.DB.prepare("SELECT value FROM site_content WHERE key='fin_settings'").first();
    if (r) { const s = JSON.parse(r.value); return { discounts: { ...FIN_DEFAULT.discounts, ...(s.discounts || {}) }, split: { ...FIN_DEFAULT.split, ...(s.split || {}) }, feePct: Number.isFinite(s.feePct) ? s.feePct : FIN_DEFAULT.feePct }; }
  } catch { /* not saved yet */ }
  return JSON.parse(JSON.stringify(FIN_DEFAULT));
}
// The discount comes only from the member's saved level, worked out on the server. A price sent by the browser is never used.
async function memberDiscount(env, email) {
  const fin = await getFin(env);
  try {
    const r = await env.DB.prepare('SELECT ml.level AS level FROM customers c JOIN m_member_levels ml ON ml.customer_id=c.id WHERE c.email=?').bind(email).first();
    const pct = r ? Number(fin.discounts[r.level]) || 0 : 0;
    if (!r || pct <= 0) return { level: r ? r.level : '', label: '', pct: 0 };
    let label = r.level;
    try { const lr = await env.DB.prepare('SELECT label FROM m_level_rules WHERE level=?').bind(r.level).first(); if (lr) label = lr.label; } catch { /* keep the key */ }
    return { level: r.level, label, pct };
  } catch { return { level: '', label: '', pct: 0 }; }
}
function applyDiscount(lines, pct) { for (const l of lines) { l.list = l.usd; if (pct > 0) l.usd = Math.round(usdCents(l.list) * (100 - pct) / 100) / 100; } }
function discountInfo(disc, lines) { const listTotal = round2(lines.reduce((s, l) => s + l.list, 0)); return { level: disc.level, label: disc.label, pct: disc.pct, usd: round2(listTotal - lines.reduce((s, l) => s + l.usd, 0)), listTotal }; }
async function recordAdj(env, ref, disc, lines) {
  try { await env.DB.prepare('INSERT OR IGNORE INTO fin_order_adj(order_ref,level,pct,subtotal_usd,discount_usd,fee_usd,created_at) VALUES(?,?,?,?,?,NULL,?)').bind(ref, disc.level || '', disc.pct, round2(lines.reduce((s, l) => s + l.list, 0)), round2(lines.reduce((s, l) => s + (l.list - l.usd), 0)), Date.now()).run(); } catch { /* finance table not created yet */ }
}
async function recordFee(env, order, tx) {
  try {
    const fees = Number(tx && tx.fees);
    if (!isFinite(fees) || fees <= 0) return;
    const usd = String(tx.currency || '').toUpperCase() === 'USD' ? fees / 100 : (order.rate > 0 ? fees / 100 / order.rate : null);
    if (usd === null) return;
    await env.DB.prepare('INSERT INTO fin_order_adj(order_ref,level,pct,subtotal_usd,discount_usd,fee_usd,created_at) VALUES(?,?,0,?,0,?,?) ON CONFLICT(order_ref) DO UPDATE SET fee_usd=excluded.fee_usd').bind(order.ref, '', order.usd_total, round2(usd), Date.now()).run();
  } catch { /* finance table not created yet */ }
}
const cents2 = (c) => Math.round(c) / 100;
async function finEntries(env) { try { return (await env.DB.prepare('SELECT id,at,kind,bucket,bucket_to,amount_cents,note FROM fin_entries ORDER BY at DESC,id DESC LIMIT 1000').all()).results; } catch { return []; } }
function finBalances(earned, entries) {
  const bal = {}; for (const [k] of FIN_BUCKETS) bal[k] = earned[k] || 0;
  for (const e of entries) { const c = e.amount_cents / 100; if (e.kind === 'spend') bal[e.bucket] -= c; else if (e.kind === 'income') bal[e.bucket] += c; else if (e.kind === 'move') { bal[e.bucket] -= c; bal[e.bucket_to] += c; } }
  for (const k of Object.keys(bal)) bal[k] = round2(bal[k]);
  return bal;
}
async function finTotals(env, fin) {
  let orders = [];
  try { orders = (await env.DB.prepare("SELECT o.ref,o.usd_total,o.paid_at,a.subtotal_usd,a.discount_usd,a.fee_usd,a.level FROM orders o LEFT JOIN fin_order_adj a ON a.order_ref=o.ref WHERE o.status='paid'").all()).results; }
  catch { orders = (await env.DB.prepare("SELECT ref,usd_total,paid_at FROM orders WHERE status='paid'").all()).results; }
  let comm = [];
  try { comm = (await env.DB.prepare("SELECT amount_cents,status,created_at FROM m_ledger WHERE status<>'void'").all()).results; } catch { comm = []; }
  return { orders, comm };
}
function finCalc(orders, comm, fin, from, to) {
  const o = orders.filter((x) => (x.paid_at || 0) >= from && (x.paid_at || 0) < to);
  const c = comm.filter((x) => x.created_at >= from && x.created_at < to);
  let list = 0, discount = 0, revenue = 0, fees = 0, estimated = 0;
  for (const x of o) {
    const rev = Number(x.usd_total) || 0; revenue += rev; list += x.subtotal_usd != null && x.subtotal_usd > 0 ? x.subtotal_usd : rev; discount += x.discount_usd || 0;
    if (x.fee_usd != null) fees += x.fee_usd; else { fees += rev * fin.feePct / 100; estimated++; }
  }
  const commissions = c.reduce((s, x) => s + x.amount_cents / 100, 0);
  const distributable = revenue - fees - commissions;
  return { orders: o.length, list: round2(list), discount: round2(discount), revenue: round2(revenue), fees: round2(fees), feesEstimated: estimated, commissions: round2(commissions), distributable: round2(distributable) };
}
async function adminFinance({ request, env }, url) {
  const fin = await getFin(env), now = Date.now(), DAY = 86400000;
  const range = ['7d', '30d', '90d', 'month', 'all'].includes(url.searchParams.get('range')) ? url.searchParams.get('range') : '30d';
  const d = new Date(now), monthStart = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
  const from = range === 'all' ? 0 : range === 'month' ? monthStart : now - ({ '7d': 7, '30d': 30, '90d': 90 }[range]) * DAY;
  const { orders, comm } = await finTotals(env, fin);
  const period = finCalc(orders, comm, fin, from, now + 1), all = finCalc(orders, comm, fin, 0, now + 1);
  const entries = await finEntries(env);
  const earnedAll = {}, earnedPeriod = {};
  for (const [k] of FIN_BUCKETS) { earnedAll[k] = Math.max(0, all.distributable) * fin.split[k] / 100; earnedPeriod[k] = Math.max(0, period.distributable) * fin.split[k] / 100; }
  const bal = finBalances(earnedAll, entries);
  const spentIn = {}; for (const [k] of FIN_BUCKETS) spentIn[k] = 0;
  for (const e of entries) if (e.kind === 'spend' && e.at >= from) spentIn[e.bucket] += e.amount_cents / 100;
  const buckets = FIN_BUCKETS.map(([k, label]) => ({ key: k, label, pct: fin.split[k], earnedPeriod: round2(earnedPeriod[k]), spentPeriod: round2(spentIn[k]), balance: bal[k] }));
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const s = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1), e = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i + 1, 1);
    const m = finCalc(orders, comm, fin, s, e);
    const spend = entries.filter((x) => x.kind === 'spend' && x.at >= s && x.at < e).reduce((t, x) => t + x.amount_cents / 100, 0);
    const extra = entries.filter((x) => x.kind === 'income' && x.at >= s && x.at < e).reduce((t, x) => t + x.amount_cents / 100, 0);
    months.push({ month: new Date(s).toISOString().slice(0, 7), orders: m.orders, in: round2(m.revenue + extra), fees: m.fees, commissions: m.commissions, spent: round2(spend), net: round2(m.revenue + extra - m.fees - m.commissions - spend) });
  }
  const byLevel = {};
  for (const x of orders) if ((x.paid_at || 0) >= from && x.discount_usd > 0) { const k = x.level || 'none'; byLevel[k] = byLevel[k] || { orders: 0, saved: 0 }; byLevel[k].orders++; byLevel[k].saved = round2(byLevel[k].saved + x.discount_usd); }
  let owed = { pending: 0, available: 0, paid: 0 };
  try { for (const r of (await env.DB.prepare("SELECT status,SUM(amount_cents) AS c FROM m_ledger WHERE status<>'void' GROUP BY status").all()).results) if (r.status in owed) owed[r.status] = round2(r.c / 100); } catch { /* none yet */ }
  const liability = round2(owed.pending + owed.available);
  return json({ range, fin, period, all, buckets, months, byLevel, commissionsOwed: { ...owed, total: liability }, reserveCoversOwed: liability === 0 ? 100 : Math.min(999, Math.round(bal.reserve / liability * 100)), entries: entries.slice(0, 200).map((e) => ({ id: e.id, at: e.at, kind: e.kind, bucket: e.bucket, bucketTo: e.bucket_to, amount: cents2(e.amount_cents), note: e.note })), buckets_meta: FIN_BUCKETS.map(([k, l]) => ({ key: k, label: l })) });
}
async function adminFinanceEntry({ request, env }) {
  const b = await readJSON(request, 2000), keys = FIN_BUCKETS.map((x) => x[0]);
  if (b.action === 'delete') {
    const id = Number(b.id); if (!Number.isInteger(id)) return json({ error: 'Unknown entry' }, 400);
    await env.DB.prepare('DELETE FROM fin_entries WHERE id=?').bind(id).run(); await audit(env, request, 'finance.entry.delete', String(id), ''); return json({ ok: true });
  }
  if (b.action !== 'add') return json({ error: 'Unknown action' }, 400);
  const kind = ['spend', 'income', 'move'].includes(b.kind) ? b.kind : '';
  if (!kind) return json({ error: 'Choose spend, income or move.' }, 400);
  if (!keys.includes(b.bucket)) return json({ error: 'Choose a bucket.' }, 400);
  const bucketTo = kind === 'move' ? String(b.bucketTo || '') : '';
  if (kind === 'move' && (!keys.includes(bucketTo) || bucketTo === b.bucket)) return json({ error: 'Choose a different bucket to move the money to.' }, 400);
  const amount = Math.round(Number(b.amount) * 100);
  if (!Number.isInteger(amount) || amount < 1 || amount > 100000000) return json({ error: 'Enter an amount between $0.01 and $1,000,000.' }, 400);
  const note = clean(b.note, 160);
  if (kind !== 'income' && note.length < 3) return json({ error: 'Add a short note saying what this is for.' }, 400);
  let at = Date.now();
  if (b.at) { const t = Date.parse(String(b.at)); if (isFinite(t) && t <= Date.now() + 86400000 && t > Date.UTC(2020, 0, 1)) at = t; }
  if (kind !== 'income' && b.force !== true) {
    const fin = await getFin(env), { orders, comm } = await finTotals(env, fin), all = finCalc(orders, comm, fin, 0, Date.now() + 1);
    const earned = {}; for (const k of keys) earned[k] = Math.max(0, all.distributable) * fin.split[k] / 100;
    const bal = finBalances(earned, await finEntries(env));
    if (amount / 100 > bal[b.bucket]) return json({ error: 'That is more than the "' + FIN_BUCKETS.find((x) => x[0] === b.bucket)[1] + '" bucket holds ($' + Math.max(0, bal[b.bucket]).toFixed(2) + '). Move money in from another bucket first, or confirm that you want to go over.', over: true, balance: bal[b.bucket] }, 409);
  }
  await env.DB.prepare('INSERT INTO fin_entries(at,kind,bucket,bucket_to,amount_cents,note,created_at) VALUES(?,?,?,?,?,?,?)').bind(at, kind, b.bucket, bucketTo, amount, note, Date.now()).run();
  await audit(env, request, 'finance.entry.' + kind, b.bucket, '$' + (amount / 100).toFixed(2));
  return json({ ok: true });
}
async function adminFinanceSettings({ request, env }) {
  if (request.method === 'GET') return json({ settings: await getFin(env), buckets: FIN_BUCKETS.map(([k, l]) => ({ key: k, label: l })) });
  const b = await readJSON(request, 3000), s = b.settings || {}, out = { discounts: {}, split: {}, feePct: 0 };
  for (const k of ['classic', 'futuristic', 'royal', 'favorite']) { const v = Number(s.discounts && s.discounts[k]); if (!isFinite(v) || v < 0 || v > 30) return json({ error: 'Discounts must be between 0% and 30%.' }, 400); out.discounts[k] = Math.round(v * 10) / 10; }
  let sum = 0;
  for (const [k] of FIN_BUCKETS) { const v = Number(s.split && s.split[k]); if (!isFinite(v) || v < 0 || v > 100) return json({ error: 'Each share must be between 0% and 100%.' }, 400); out.split[k] = Math.round(v * 10) / 10; sum += out.split[k]; }
  if (Math.abs(sum - 100) > 0.05) return json({ error: 'The shares must add up to exactly 100%. They add up to ' + (Math.round(sum * 10) / 10) + '%.' }, 400);
  const fp = Number(s.feePct); if (!isFinite(fp) || fp < 0 || fp > 10) return json({ error: 'The payment fee estimate must be between 0% and 10%.' }, 400);
  out.feePct = Math.round(fp * 100) / 100;
  await setSetting(env, 'fin_settings', out);
  await audit(env, request, 'finance.settings', '', 'split and discounts');
  return json({ ok: true, settings: out });
}
async function adminLevels({ request, env }) {
  const fin = await getFin(env);
  if (request.method === 'GET') {
    let rules = []; try { rules = (await env.DB.prepare('SELECT level,rank,label,min_purchases,max_purchases,min_spend_usd,min_days,min_referrals,min_reviews,min_contributions FROM m_level_rules ORDER BY rank').all()).results; } catch { rules = []; }
    return json({ rules: rules.map((r) => ({ ...r, discount: fin.discounts[r.level] || 0, perks: FIN_PERKS[r.level] || [] })) });
  }
  const b = await readJSON(request, 1500), lv = String(b.level || '');
  if (!['futuristic', 'royal', 'favorite'].includes(lv)) return json({ error: 'Only Futuristic, Royal and Favorite have requirements to reach.' }, 400);
  const days = Number(b.min_days), spend = Number(b.min_spend_usd), purchases = Number(b.min_purchases);
  if (!Number.isInteger(days) || days < 0 || days > 3650) return json({ error: 'Account age must be 0 to 3650 days.' }, 400);
  if (!isFinite(spend) || spend < 0 || spend > 1000000) return json({ error: 'Spending must be 0 to 1,000,000 dollars.' }, 400);
  if (!Number.isInteger(purchases) || purchases < 1 || purchases > 100000) return json({ error: 'Purchases must be a whole number from 1.' }, 400);
  await env.DB.prepare('UPDATE m_level_rules SET min_days=?,min_spend_usd=?,min_purchases=?,updated_at=? WHERE level=?').bind(days, round2(spend), purchases, Date.now(), lv).run();
  await audit(env, request, 'finance.level', lv, days + ' days, $' + spend + ', ' + purchases + ' purchases');
  return json({ ok: true });
}
async function levelsPublic({ env }) {
  const fin = await getFin(env); let rules = [];
  try { rules = (await env.DB.prepare('SELECT level,rank,label,min_purchases,min_spend_usd,min_days FROM m_level_rules ORDER BY rank').all()).results; } catch { rules = []; }
  return json({ levels: rules.map((r) => ({ level: r.level, label: r.label, discount: fin.discounts[r.level] || 0, minPurchases: r.min_purchases, minSpend: r.min_spend_usd, minDays: r.min_days, perks: FIN_PERKS[r.level] || [] })) }, 200, { 'cache-control': 'public, max-age=60' });
}

async function markPaid(env, order, tx) {
  const r = await env.DB.prepare("UPDATE orders SET status='paid',paid_at=?,paystack_id=? WHERE ref=? AND status!='paid'").bind(Date.now(), String(tx.id || ''), order.ref).run();
  if (r.meta.changes > 0) await recordFee(env, order, tx);
  return r.meta.changes > 0;
}
const flag = (env, order, why) => env.DB.prepare("UPDATE orders SET status='review',note=? WHERE ref=? AND status!='paid'").bind(why, order.ref).run();
async function deliver(env, order) {
  const ids = JSON.parse(order.items), T = await titlesFor(env, ids);
  return ids.map((id) => ({ id, title: T.get(id).t, kind: T.get(id).kind }));
}

async function checkout({ request, env }) {
  if (!env.PAYSTACK_SECRET_KEY) return json({ error: 'Online payment is not switched on yet.', code: 'not_configured' }, 503);
  if (!(await limit(env, 'co:' + (await ipHash(request, env)), 10, 3600))) return json({ error: 'Too many attempts. Please try again later.' }, 429);
  const b = await readJSON(request); // any "amount" or "price" sent by the browser is ignored
  const email = clean(b.email, 254).toLowerCase();
  if (!validEmail(email)) return json({ error: 'Please enter a valid email address.' }, 400);
  const ids = Array.isArray(b.items) ? [...new Set(b.items.map((x) => String(x)))] : [];
  if (!ids.length || ids.length > 25) return json({ error: 'Your cart is empty or too large.' }, 400);
  const lines = [];
  for (const id of ids) {
    const p = await productOf(env, id);
    if (!p || p.status !== 'published') return json({ error: 'One of the items is no longer available.', item: id }, 400);
    lines.push({ id, title: p.t, usd: p.p });
  }
  const disc = await memberDiscount(env, email);
  applyDiscount(lines, disc.pct);
  if (b.method !== 'ngn' && checkoutCurrency(env) === 'USD') {
    // Charged in dollars: no exchange rate is used, so nothing can be converted or rounded up on the way.
    const cents = lines.reduce((s, l) => s + usdCents(l.usd), 0);
    if (!Number.isInteger(cents) || cents < 100) return json({ error: 'We could not price this order. Please try again.' }, 400);
    const usdTotal = cents / 100;
    const ref = 'IBJ-' + rand(16);
    await env.DB.prepare('INSERT INTO orders(ref,email,items,usd_total,ngn_kobo,rate,rate_at,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)').bind(ref, email, JSON.stringify(ids), usdTotal, 0, 1, Date.now(), 'pending', Date.now()).run();
    await recordAdj(env, ref, disc, lines);
    const origin = new URL(request.url).origin;
    const r = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ email, amount: cents, currency: 'USD', reference: ref, callback_url: origin + '/order', metadata: { order_ref: ref, items: ids, source: 'ibjstudio.com' } }),
    });
    const d = await r.json().catch(() => null);
    if (!r.ok || !d || !d.status || !d.data?.authorization_url) {
      await env.DB.prepare("UPDATE orders SET status='failed',note='init_failed' WHERE ref=?").bind(ref).run();
      return json({ error: 'We could not start the payment. Please try again.' }, 502);
    }
    return json({ ok: true, reference: ref, authorization_url: d.data.authorization_url, currency: 'USD', usdTotal, totalUsd: usdTotal, discount: discountInfo(disc, lines), lines: lines.map((l) => ({ id: l.id, title: l.title, usd: l.usd, list: l.list })), notice: 'Your payment is processed in US dollars (USD). If your card is in another currency, your bank may convert the amount using its own rate and may add fees.' });
  }
  const fx = await getRate(env);
  if (!fx) return json({ error: 'Exchange rates are unavailable right now. Please try again shortly.' }, 503);
  const margin = Number(env.FX_MARGIN_PERCENT || 0) || 0;
  lines.forEach((l) => { l.ngn = ngnFor(l.usd, fx.ngn, margin); });
  const totalNgn = lines.reduce((s, l) => s + l.ngn, 0);
  const kobo = totalNgn * 100;
  const usdTotal = round2(lines.reduce((s, l) => s + l.usd, 0));
  const ref = 'IBJ-' + rand(16);
  await env.DB.prepare('INSERT INTO orders(ref,email,items,usd_total,ngn_kobo,rate,rate_at,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)').bind(ref, email, JSON.stringify(ids), usdTotal, kobo, fx.ngn, fx.at, 'pending', Date.now()).run();
  await recordAdj(env, ref, disc, lines);
  const origin = new URL(request.url).origin;
  const r = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ email, amount: kobo, currency: 'NGN', channels: ['card', 'bank_transfer'], reference: ref, callback_url: origin + '/order', metadata: { order_ref: ref, items: ids, source: 'ibjstudio.com' } }),
  });
  const d = await r.json().catch(() => null);
  if (!r.ok || !d || !d.status || !d.data?.authorization_url) {
    await env.DB.prepare("UPDATE orders SET status='failed',note='init_failed' WHERE ref=?").bind(ref).run();
    return json({ error: 'We could not start the payment. Please try again.' }, 502);
  }
  return json({ ok: true, reference: ref, authorization_url: d.data.authorization_url, currency: 'NGN', totalNgn, usdTotal, discount: discountInfo(disc, lines), rate: fx.ngn, rateAt: fx.at, lines, notice: 'Your payment is processed in Nigerian naira (NGN). If your card is in another currency, your bank may convert the amount using its own rate and may add fees. For bank transfer, send the exact amount within the time Paystack shows.' });
}

async function verify({ request, env }, url) {
  if (!env.PAYSTACK_SECRET_KEY) return json({ error: 'Online payment is not switched on yet.' }, 503);
  if (!(await limit(env, 'vf:' + (await ipHash(request, env)), 40, 60))) return json({ error: 'Too many requests.' }, 429);
  const ref = clean(url.searchParams.get('reference') || url.searchParams.get('trxref'), 80);
  const order = await getOrder(env, ref);
  if (!order) return json({ error: 'Order not found.' }, 404);
  if (order.status !== 'paid') {
    const tx = await paystackVerify(env, ref);
    const res = checkTx(order, tx);
    if (res === 'ok') await markPaid(env, order, tx);
    else if (/mismatch|^currency_not_/.test(res)) { await flag(env, order, res); return json({ status: 'review', message: 'We received your payment but need to check it. We will contact you.' }); }
    else if (tx && ['failed', 'abandoned', 'reversed'].includes(tx.status)) return json({ status: 'failed', message: 'The payment is not confirmed. If you sent a bank transfer, do not pay again: wait a few minutes and reload this page.' });
    else return json({ status: 'pending', message: 'We are still waiting for confirmation from Paystack. If you have paid, do not pay again: reload this page in a few minutes.' });
  }
  const fresh = await getOrder(env, ref);
  const idrow = await awardForOrder(env, fresh);
  const me = await vaultCustomer(request, env);
  let extra = {};
  if (!me || me.email !== fresh.email) { const c = await upsertCustomer(env, fresh.email); extra = { 'set-cookie': vaultCookie(await newSession(env, c.id)) }; }
  return json({ status: 'paid', reference: ref, ngn: fresh.ngn_kobo / 100, currency: chargeOf(fresh).currency, charged: chargeOf(fresh).minor / 100, items: await deliver(env, fresh), member: idrow ? { code: idrow.code, founding: !!idrow.founding } : null }, 200, extra);
}

async function webhook({ request, env }) {
  if (!env.PAYSTACK_SECRET_KEY) return json({ error: 'not configured' }, 503);
  const raw = await request.text();
  if (raw.length > 200000) return json({ error: 'too large' }, 413);
  const expect = await hmac(env.PAYSTACK_SECRET_KEY, raw, 'SHA-512');
  if (!safeEq((request.headers.get('x-paystack-signature') || '').toLowerCase(), expect)) return json({ error: 'invalid signature' }, 401);
  let ev;
  try { ev = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  const data = ev.data || {};
  const eid = String(ev.event) + ':' + String(data.id || data.reference || '');
  if (await env.DB.prepare('SELECT id FROM webhook_events WHERE id=?').bind(eid).first()) return json({ ok: true, duplicate: true });
  const done = () => env.DB.prepare('INSERT OR IGNORE INTO webhook_events(id,event,ref,at) VALUES(?,?,?,?)').bind(eid, String(ev.event || ''), String(data.reference || ''), Date.now()).run();
  if (ev.event !== 'charge.success') return json({ ok: true, ignored: ev.event });
  const order = await getOrder(env, String(data.reference || ''));
  if (!order) return json({ ok: true, ignored: 'unknown_reference' });
  const pre = checkTx(order, data);
  if (pre !== 'ok') { await flag(env, order, pre); return json({ ok: true, flagged: pre }); }
  const tx = await paystackVerify(env, order.ref); // confirm with Paystack before trusting the event
  const res = checkTx(order, tx);
  if (/mismatch|^currency_not_/.test(res)) { await flag(env, order, res); await done(); return json({ ok: true, flagged: res }); }
  if (res !== 'ok') return json({ error: 'not confirmed yet' }, 503); // Paystack sends the event again
  const first = await markPaid(env, order, tx);
  await awardForOrder(env, order);
  await done();
  return json({ ok: true, paid: true, first });
}

// ---------- Support chat (customers) ----------
function luhn(s) { let sum = 0, alt = false; for (let i = s.length - 1; i >= 0; i--) { let n = +s[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } sum += n; alt = !alt; } return sum % 10 === 0; }
function looksSensitive(s) {
  const digits = s.replace(/[ -]/g, '');
  for (const x of digits.match(/\d{13,19}/g) || []) if (luhn(x)) return true;
  return /\b(cvv|cvc|otp|pin)\b\s*[:=]?\s*\d{3,8}/i.test(s) || /password\s*[:=]/i.test(s);
}
const SENSITIVE_MSG = 'For your safety, please do not share card numbers, CVV, PIN, OTP or passwords in chat.';
async function notifyAdmin(env, subject, text) {
  if (!env.BREVO_API_KEY || !env.ADMIN_EMAIL || !env.NOTIFY_FROM) return false;
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ sender: { name: 'IBJSTUDIO Support', email: env.NOTIFY_FROM }, to: [{ email: env.ADMIN_EMAIL }], subject, textContent: text }) });
    return r.ok;
  } catch { return false; }
}
async function convAuth(env, id, token) {
  if (!/^[a-f0-9]{16}$/.test(id || '') || !/^[a-f0-9]{48}$/.test(token || '')) return null;
  const c = await env.DB.prepare('SELECT * FROM conversations WHERE id=?').bind(id).first();
  if (!c) return null;
  return safeEq(await sha256(token), c.token_hash) ? c : null;
}
const pubMsg = (m) => ({ id: m.id, from: m.sender, body: m.body, at: m.created_at });

async function chatStart({ request, env, waitUntil }) {
  const ip = await ipHash(request, env);
  if (!(await limit(env, 'cs:' + ip, 5, 3600))) return json({ error: 'Too many new chats. Please try again later.' }, 429);
  const b = await readJSON(request);
  if (b.website) return json({ ok: true }); // honeypot field: real people leave it empty
  const name = clean(b.name, 80), email = clean(b.email, 254).toLowerCase(), msg = clean(b.message, 1000);
  if (!name) return json({ error: 'Please tell us your name.' }, 400);
  if (!validEmail(email)) return json({ error: 'Please enter a valid email so we can reply.' }, 400);
  if (!msg) return json({ error: 'Please type your message.' }, 400);
  if (looksSensitive(msg)) return json({ error: SENSITIVE_MSG }, 400);
  const id = rand(8), token = rand(24), now = Date.now();
  await env.DB.prepare('INSERT INTO conversations(id,token_hash,name,email,status,unread_admin,created_at,last_message_at,last_sender) VALUES(?,?,?,?,?,?,?,?,?)').bind(id, await sha256(token), name, email, 'new', 1, now, now, 'customer').run();
  await env.DB.prepare('INSERT INTO messages(conv_id,sender,body,created_at) VALUES(?,?,?,?)').bind(id, 'customer', msg, now).run();
  const p = notifyAdmin(env, 'New IBJSTUDIO chat from ' + name, name + ' <' + email + '>\n\n' + msg + '\n\nOpen your inbox: ' + new URL(request.url).origin + '/admin');
  if (waitUntil) waitUntil(p);
  const rows = (await env.DB.prepare('SELECT * FROM messages WHERE conv_id=? ORDER BY id').bind(id).all()).results;
  return json({ ok: true, id, token, messages: rows.map(pubMsg), notice: 'Thanks, your message was received. If we are offline, we will reply by email as soon as we can. A response may not be immediate.' });
}
async function chatSend({ request, env, waitUntil }) {
  const b = await readJSON(request);
  const c = await convAuth(env, b.id, b.token);
  if (!c) return json({ error: 'Conversation not found.' }, 403);
  if (!(await limit(env, 'cm:' + c.id, 20, 60)) || !(await limit(env, 'cmi:' + (await ipHash(request, env)), 60, 3600))) return json({ error: 'You are sending messages too quickly.' }, 429);
  const msg = clean(b.message, 1000);
  if (!msg) return json({ error: 'Please type your message.' }, 400);
  if (looksSensitive(msg)) return json({ error: SENSITIVE_MSG }, 400);
  const now = Date.now();
  const r = await env.DB.prepare('INSERT INTO messages(conv_id,sender,body,created_at) VALUES(?,?,?,?)').bind(c.id, 'customer', msg, now).run();
  const wasUnread = c.unread_admin === 1;
  const status = c.status === 'waiting' || c.status === 'closed' ? 'open' : c.status;
  await env.DB.prepare('UPDATE conversations SET last_message_at=?,last_sender=?,unread_admin=1,status=? WHERE id=?').bind(now, 'customer', status, c.id).run();
  if (!wasUnread && waitUntil) waitUntil(notifyAdmin(env, 'New reply from ' + c.name, c.name + ' <' + c.email + '>\n\n' + msg + '\n\nOpen your inbox: ' + new URL(request.url).origin + '/admin'));
  return json({ ok: true, status });
}
async function chatMessages({ request, env }, url) {
  const c = await convAuth(env, url.searchParams.get('id'), url.searchParams.get('token'));
  if (!c) return json({ error: 'Conversation not found.' }, 403);
  const after = Math.max(0, parseInt(url.searchParams.get('after') || '0', 10) || 0);
  const rows = (await env.DB.prepare('SELECT * FROM messages WHERE conv_id=? AND id>? ORDER BY id LIMIT 200').bind(c.id, after).all()).results;
  return json({ messages: rows.map(pubMsg), status: c.status });
}

// ---------- Admin (password + signed session cookie) ----------
const COOKIE = 'ibj_admin';
// ---------- Admin two-step login (authenticator app + recovery codes) ----------
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function b32enc(bytes) { let bits = 0, val = 0, out = ''; for (const b of bytes) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } } if (bits > 0) out += B32[(val << (5 - bits)) & 31]; return out; }
function b32dec(str) { str = String(str).replace(/[\s=-]/g, '').toUpperCase(); let bits = 0, val = 0; const out = []; for (const c of str) { const i = B32.indexOf(c); if (i < 0) return null; val = (val << 5) | i; bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } } return new Uint8Array(out); }
async function totpAt(secret, step) {
  const key = await crypto.subtle.importKey('raw', b32dec(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const msg = new Uint8Array(8); let n = step; for (let i = 7; i >= 0; i--) { msg[i] = n & 255; n = Math.floor(n / 256); }
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg)); const o = h[19] & 15;
  return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000).padStart(6, '0');
}
async function adminSecurityRow(env) { try { return await env.DB.prepare('SELECT totp_secret,enabled,last_step FROM admin_security WHERE id=1').first(); } catch { return null; } }
async function totpCheck(env, code) {
  const row = await adminSecurityRow(env);
  if (!row || !row.totp_secret) return false;
  const now = Math.floor(Date.now() / 30000);
  for (const d of [-1, 0, 1]) {
    const st = now + d;
    if (st <= row.last_step) continue; // a code can only be used once
    if (safeEq(await totpAt(row.totp_secret, st), code)) { const u = await env.DB.prepare('UPDATE admin_security SET last_step=? WHERE id=1 AND last_step<?').bind(st, st).run(); return u.meta.changes === 1; }
  }
  return false;
}
async function useRecovery(env, code) {
  const c = String(code).toLowerCase().replace(/[^a-f0-9]/g, '');
  if (c.length !== 10) return false;
  const u = await env.DB.prepare('UPDATE admin_recovery SET used=1 WHERE code_hash=? AND used=0').bind(await sha256('rc:' + c)).run();
  return u.meta.changes === 1;
}
async function logAdminLogin(env, request, ok, note) {
  try {
    await env.DB.prepare('INSERT INTO admin_login_log(at,ip_hash,ok,note) VALUES(?,?,?,?)').bind(Date.now(), (await ipHash(request, env)).slice(0, 12), ok ? 1 : 0, note + ' · ' + (request.headers.get('cf-ipcountry') || '??')).run();
    await env.DB.prepare('DELETE FROM admin_login_log WHERE id < (SELECT MAX(id) FROM admin_login_log) - 200').run();
  } catch { /* log table not created yet */ }
}
async function adminLogin({ request, env, waitUntil }) {
  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return json({ error: 'Admin login is not configured yet.' }, 503);
  if (!(await limit(env, 'al:' + (await ipHash(request, env)), 8, 900))) return json({ error: 'Too many attempts. Please wait 15 minutes.' }, 429);
  const b = await readJSON(request, 2000);
  const same = safeEq(await sha256('pw:' + clean(b.password, 200)), await sha256('pw:' + env.ADMIN_PASSWORD));
  if (!same) { await logAdminLogin(env, request, false, 'wrong password'); return json({ error: 'Incorrect password.' }, 401); }
  const sec = await adminSecurityRow(env);
  let how = 'password';
  if (sec && sec.enabled) {
    const code = clean(b.code, 24).replace(/\s/g, '');
    if (!code) return json({ need2fa: true });
    if (!(await limit(env, 'a2:' + (await ipHash(request, env)), 6, 900))) return json({ error: 'Too many attempts. Please wait 15 minutes.' }, 429);
    const isTotp = /^\d{6}$/.test(code);
    const ok = isTotp ? await totpCheck(env, code) : await useRecovery(env, code);
    if (!ok) { await logAdminLogin(env, request, false, 'wrong code'); return json({ error: 'That code is not right, or it was already used.', need2fa: true }, 401); }
    how = isTotp ? 'password + app code' : 'password + RECOVERY code';
  }
  const exp = Date.now() + 12 * 3600e3;
  const val = exp + '.' + (await hmac(env.SESSION_SECRET, 'admin.' + exp));
  await logAdminLogin(env, request, true, how);
  const alert = notifyAdmin(env, 'IBJSTUDIO admin sign-in', 'Someone signed in to your IBJSTUDIO admin page.\nTime (UTC): ' + new Date().toISOString() + '\nCountry: ' + (request.headers.get('cf-ipcountry') || 'unknown') + '\nMethod: ' + how + '\n\nIf this was not you, change ADMIN_PASSWORD and SESSION_SECRET in Cloudflare right now.');
  if (waitUntil) waitUntil(alert); else await alert;
  return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=${val}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200` });
}
async function adminSecurity({ env }) {
  const row = await adminSecurityRow(env);
  let logins = [];
  try { logins = (await env.DB.prepare('SELECT at,ok,note FROM admin_login_log ORDER BY id DESC LIMIT 20').all()).results; } catch { /* ignore */ }
  return json({ enabled: !!(row && row.enabled), logins });
}
async function admin2faStart({ env }) {
  const row = await adminSecurityRow(env);
  if (row && row.enabled) return json({ error: 'Two-step login is already on.' }, 400);
  const secret = b32enc(crypto.getRandomValues(new Uint8Array(20)));
  await env.DB.prepare('INSERT INTO admin_security(id,totp_secret,enabled,last_step,updated_at) VALUES(1,?,0,0,?) ON CONFLICT(id) DO UPDATE SET totp_secret=excluded.totp_secret,enabled=0,last_step=0,updated_at=excluded.updated_at').bind(secret, Date.now()).run();
  return json({ ok: true, secret: secret.match(/.{1,4}/g).join(' '), uri: 'otpauth://totp/IBJSTUDIO:admin?secret=' + secret + '&issuer=IBJSTUDIO' });
}
async function admin2faEnable({ request, env }) {
  const row = await adminSecurityRow(env);
  if (!row || !row.totp_secret || row.enabled) return json({ error: 'Start the setup first.' }, 400);
  if (!(await limit(env, 'a2e', 10, 900))) return json({ error: 'Too many attempts. Please wait.' }, 429);
  const b = await readJSON(request, 500);
  if (!/^\d{6}$/.test(clean(b.code, 10)) || !(await totpCheck(env, clean(b.code, 10)))) return json({ error: 'That code is not right. Check the setup key and try the newest code.' }, 400);
  await env.DB.prepare('DELETE FROM admin_recovery').run();
  const codes = [];
  for (let i = 0; i < 10; i++) { const c = rand(5); codes.push(c.slice(0, 5) + '-' + c.slice(5)); await env.DB.prepare('INSERT INTO admin_recovery(code_hash,used,created_at) VALUES(?,0,?)').bind(await sha256('rc:' + c), Date.now()).run(); }
  await env.DB.prepare('UPDATE admin_security SET enabled=1,updated_at=? WHERE id=1').bind(Date.now()).run();
  await audit(env, request, 'security.2fa.on', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true, recovery: codes });
}
async function admin2faDisable({ request, env }) {
  const b = await readJSON(request, 1000);
  if (!(await limit(env, 'a2d', 6, 900))) return json({ error: 'Too many attempts. Please wait.' }, 429);
  if (!safeEq(await sha256('pw:' + clean(b.password, 200)), await sha256('pw:' + env.ADMIN_PASSWORD))) return json({ error: 'Incorrect password.' }, 401);
  const code = clean(b.code, 24).replace(/\s/g, '');
  const ok = /^\d{6}$/.test(code) ? await totpCheck(env, code) : await useRecovery(env, code);
  if (!ok) return json({ error: 'That code is not right.' }, 401);
  await env.DB.prepare('DELETE FROM admin_security').run(); await env.DB.prepare('DELETE FROM admin_recovery').run();
  await audit(env, request, 'security.2fa.off', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
}

// ---------- Admin backup and restore ----------
async function rowsOf(env, q) { try { return (await env.DB.prepare(q).all()).results; } catch { return []; } }
async function adminBackup({ env }, url) {
  const what = url.searchParams.get('what');
  let data;
  if (what === 'content') data = { format: 'ibjstudio-content-backup', version: 1, created: new Date().toISOString(),
    products: await rowsOf(env, 'SELECT id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source FROM products'),
    prompts: await rowsOf(env, 'SELECT product_id,content FROM prompts'),
    prompt_variants: await rowsOf(env, 'SELECT product_id,platform,label,content,instructions FROM prompt_variants'),
    books: await rowsOf(env, 'SELECT product_id,title,author,blurb,cover,body,pdf_b64 FROM books'),
    site_images: await rowsOf(env, 'SELECT id,mime,data_b64 FROM site_images'),
    media: await rowsOf(env, 'SELECT id,kind,mime,orig_mode,orig_key,bytes,label,created_at FROM media'),
    watermark_settings: await getSetting(env, 'watermark_settings', WM_DEFAULT),
    card_templates: await rowsOf(env, 'SELECT level,kind,image_path,layout,active FROM card_templates') };
  else if (what === 'data') data = { format: 'ibjstudio-data-backup', version: 1, created: new Date().toISOString(), note: 'Contains customer emails and chats. Keep it private.',
    customers: await rowsOf(env, 'SELECT id,email,created_at,last_login FROM customers'),
    orders: await rowsOf(env, 'SELECT * FROM orders'),
    ibj_ids: await rowsOf(env, 'SELECT * FROM ibj_ids'),
    member_profiles: await rowsOf(env, 'SELECT * FROM member_profiles'),
    map_signatures: await rowsOf(env, 'SELECT * FROM map_signatures'),
    conversations: await rowsOf(env, 'SELECT * FROM conversations'),
    messages: await rowsOf(env, 'SELECT * FROM messages'),
    referral_codes: await rowsOf(env, 'SELECT * FROM referral_codes'), referrals: await rowsOf(env, 'SELECT * FROM referrals'),
    commissions: await rowsOf(env, 'SELECT * FROM commissions'), withdrawals: await rowsOf(env, 'SELECT * FROM withdrawals'),
    creators: await rowsOf(env, 'SELECT * FROM creators'), creator_products: await rowsOf(env, 'SELECT * FROM creator_products'), creator_earnings: await rowsOf(env, 'SELECT * FROM creator_earnings') };
  else return json({ error: 'Choose content or data.' }, 400);
  return new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json; charset=utf-8', 'content-disposition': `attachment; filename="ibjstudio-${what}-backup-${new Date().toISOString().slice(0, 10)}.json"`, 'cache-control': 'no-store' } });
}
async function adminRestore({ request, env }) {
  const b = await readJSON(request, 14000000);
  const d = b.backup;
  if (!d || d.format !== 'ibjstudio-content-backup' || d.version !== 1) return json({ error: 'This is not an IBJSTUDIO content backup file.' }, 400);
  const n = { prompts: 0, ai_versions: 0, books: 0, pictures: 0, cards: 0, skipped: 0 };
  const isB64 = (x, max) => typeof x === 'string' && x.length <= max && /^[A-Za-z0-9+/=]*$/.test(x);
  for (const p of Array.isArray(d.prompts) ? d.prompts : []) {
    if ((await productOf(env, p.product_id)) && typeof p.content === 'string' && p.content.length <= 20000) { await env.DB.prepare('INSERT INTO prompts(product_id,content,updated_at) VALUES(?,?,?) ON CONFLICT(product_id) DO UPDATE SET content=excluded.content,updated_at=excluded.updated_at').bind(p.product_id, p.content, Date.now()).run(); n.prompts++; } else n.skipped++;
  }
  for (const v of Array.isArray(d.prompt_variants) ? d.prompt_variants : []) {
    if ((await productOf(env, v.product_id)) && kindOf(v.product_id) === 'image' && v.platform !== 'midjourney' && /^[a-z0-9-]{2,30}$/.test(String(v.platform)) && typeof v.content === 'string' && v.content.length > 0 && v.content.length <= 20000) { await env.DB.prepare('INSERT INTO prompt_variants(product_id,platform,label,content,instructions,updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT(product_id,platform) DO UPDATE SET label=excluded.label,content=excluded.content,instructions=excluded.instructions,updated_at=excluded.updated_at').bind(v.product_id, v.platform, clean(v.label, 60), v.content, clean(v.instructions, 1000), Date.now()).run(); n.ai_versions++; } else n.skipped++;
  }
  for (const k of Array.isArray(d.books) ? d.books : []) {
    if ((await productOf(env, k.product_id)) && isBook(k.product_id) && clean(k.title, 200) && typeof (k.body ?? '') === 'string' && String(k.body ?? '').length <= 900000 && (k.pdf_b64 == null || k.pdf_b64 === '' || isB64(k.pdf_b64, 1900000))) { await env.DB.prepare('INSERT INTO books(product_id,title,author,blurb,cover,body,pdf_b64,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(product_id) DO UPDATE SET title=excluded.title,author=excluded.author,blurb=excluded.blurb,cover=excluded.cover,body=excluded.body,pdf_b64=excluded.pdf_b64,updated_at=excluded.updated_at').bind(k.product_id, clean(k.title, 200), clean(k.author, 120), clean(k.blurb, 3000), clean(k.cover, 200), String(k.body ?? ''), k.pdf_b64 || null, Date.now()).run(); n.books++; } else n.skipped++;
  }
  for (const mrow of Array.isArray(d.media) ? d.media : []) {
    if (/^(media-[a-f0-9]{12}|pub\/[a-f0-9]{12}\.(mp4|webm|mov))$/.test(String(mrow.id)) && ['image', 'video'].includes(mrow.kind) && ['none', 'd1', 'r2', 'na'].includes(mrow.orig_mode)) { await env.DB.prepare('INSERT OR IGNORE INTO media(id,kind,mime,orig_mode,orig_key,bytes,label,created_at) VALUES(?,?,?,?,?,?,?,?)').bind(mrow.id, mrow.kind, clean(mrow.mime, 40), mrow.orig_mode, clean(mrow.orig_key, 80), Math.max(0, Number(mrow.bytes) || 0), clean(mrow.label, 80), Number(mrow.created_at) || Date.now()).run(); n.library = (n.library || 0) + 1; }
  }
  if (d.watermark_settings) { const wc = wmClean(d.watermark_settings); if (wc.out) { await setSetting(env, 'watermark_settings', wc.out); n.watermark = 1; } }
  const SIG = { 'image/jpeg': '/9j/', 'image/png': 'iVBOR', 'image/webp': 'UklGR' };
  for (const im of Array.isArray(d.site_images) ? d.site_images : []) {
    if (/^((book|card|media|orig)-[a-z0-9-]{3,80}|watermark)$/.test(String(im.id)) && SIG[im.mime] && isB64(im.data_b64, 1950000) && String(im.data_b64).startsWith(SIG[im.mime])) { await env.DB.prepare('INSERT INTO site_images(id,mime,data_b64,updated_at) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET mime=excluded.mime,data_b64=excluded.data_b64,updated_at=excluded.updated_at').bind(im.id, im.mime, im.data_b64, Date.now()).run(); n.pictures++; } else n.skipped++;
  }
  for (const c of Array.isArray(d.card_templates) ? d.card_templates : []) {
    let layout; try { layout = JSON.parse(c.layout); } catch { layout = null; }
    const okBox = (o) => o && ['x', 'y', 'size'].every((k) => typeof o[k] === 'number' && isFinite(o[k]));
    const pathOk = (/^\/?[A-Za-z0-9._\/-]{1,120}$/.test(String(c.image_path)) && !String(c.image_path).includes('..')) || /^\/api\/img\?id=card-[a-z0-9-]{3,80}$/.test(String(c.image_path));
    if (/^[a-z]{3,20}$/.test(String(c.level)) && ['standard', 'founding'].includes(c.kind) && pathOk && layout && typeof layout.width === 'number' && typeof layout.height === 'number' && okBox(layout.name) && okBox(layout.id)) { await env.DB.prepare('INSERT INTO card_templates(level,kind,image_path,layout,active,updated_at) VALUES(?,?,?,?,1,?) ON CONFLICT(level,kind) DO UPDATE SET image_path=excluded.image_path,layout=excluded.layout,active=1,updated_at=excluded.updated_at').bind(c.level, c.kind, c.image_path, JSON.stringify(layout), Date.now()).run(); n.cards++; } else n.skipped++;
  }
  await audit(env, request, 'backup.restore', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true, restored: n });
}
const adminLogout = () => json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0` });
async function isAdmin(request, env) {
  if (!env.SESSION_SECRET) return false;
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + COOKIE + '=([^;]+)'));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!/^\d+$/.test(exp || '') || Number(exp) < Date.now()) return false;
  if (!safeEq(sig || '', await hmac(env.SESSION_SECRET, 'admin.' + exp))) return false;
  return request.method === 'GET' || request.headers.get('x-requested-with') === 'ibj-admin'; // blocks cross-site form posts
}
const STATUSES = ['new', 'open', 'waiting', 'closed'];
async function adminConversations({ env }, url) {
  const st = url.searchParams.get('status');
  const where = STATUSES.includes(st) ? 'WHERE c.status=?' : '';
  const q = `SELECT c.id,c.name,c.email,c.status,c.unread_admin,c.last_message_at,c.last_sender,(SELECT body FROM messages m WHERE m.conv_id=c.id ORDER BY m.id DESC LIMIT 1) AS preview FROM conversations c ${where} ORDER BY c.last_message_at DESC LIMIT 100`;
  const stmt = env.DB.prepare(q);
  const rows = (where ? await stmt.bind(st).all() : await stmt.all()).results;
  const counts = (await env.DB.prepare('SELECT status,COUNT(*) AS n FROM conversations GROUP BY status').all()).results;
  return json({ conversations: rows.map((r) => ({ ...r, preview: String(r.preview || '').slice(0, 120) })), counts });
}
async function adminConversationGet({ env }, url) {
  const id = url.searchParams.get('id');
  const c = await env.DB.prepare('SELECT id,name,email,status,unread_admin,created_at FROM conversations WHERE id=?').bind(id).first();
  if (!c) return json({ error: 'Not found' }, 404);
  if (!url.searchParams.get('peek')) await env.DB.prepare("UPDATE conversations SET unread_admin=0,status=CASE WHEN status='new' THEN 'open' ELSE status END WHERE id=?").bind(id).run();
  const rows = (await env.DB.prepare('SELECT * FROM messages WHERE conv_id=? ORDER BY id').bind(id).all()).results;
  return json({ conversation: c, messages: rows.map(pubMsg) });
}
async function adminConversationPost({ request, env }) {
  const b = await readJSON(request, 6000);
  const c = await env.DB.prepare('SELECT * FROM conversations WHERE id=?').bind(String(b.id || '')).first();
  if (!c) return json({ error: 'Not found' }, 404);
  const now = Date.now();
  if (b.action === 'reply') {
    const msg = clean(b.message, 2000);
    if (!msg) return json({ error: 'Type a reply first.' }, 400);
    await env.DB.prepare('INSERT INTO messages(conv_id,sender,body,created_at) VALUES(?,?,?,?)').bind(c.id, 'admin', msg, now).run();
    await env.DB.prepare("UPDATE conversations SET last_message_at=?,last_sender='admin',unread_admin=0,status='waiting' WHERE id=?").bind(now, c.id).run();
  } else if (b.action === 'status' && STATUSES.includes(b.status)) {
    await env.DB.prepare('UPDATE conversations SET status=? WHERE id=?').bind(b.status, c.id).run();
  } else if (b.action === 'unread') {
    await env.DB.prepare('UPDATE conversations SET unread_admin=? WHERE id=?').bind(b.value ? 1 : 0, c.id).run();
  } else return json({ error: 'Unknown action' }, 400);
  return json({ ok: true });
}
async function adminPrompts({ request, env }, url) {
  if (request.method === 'GET') {
    const id = url.searchParams.get('id');
    if (id) {
      const prod = await productOf(env, id);
      if (!prod) return json({ error: 'Unknown product' }, 404);
      const p = await env.DB.prepare('SELECT content FROM prompts WHERE product_id=?').bind(id).first();
      return json({ id, title: prod.t, usd: prod.p, content: p ? p.content : '' });
    }
    const set = new Set((await env.DB.prepare('SELECT product_id FROM prompts').all()).results.map((r) => r.product_id));
    return json({ products: (await allProducts(env)).map((p) => ({ id: p.id, title: p.title, usd: p.usd, hasContent: set.has(p.id) })) });
  }
  const b = await readJSON(request, 40000);
  if (!(await productOf(env, b.id))) return json({ error: 'Unknown product' }, 404);
  const content = clean(b.content, 30000);
  if (!content) await env.DB.prepare('DELETE FROM prompts WHERE product_id=?').bind(b.id).run();
  else await env.DB.prepare('INSERT INTO prompts(product_id,content,updated_at) VALUES(?,?,?) ON CONFLICT(product_id) DO UPDATE SET content=excluded.content,updated_at=excluded.updated_at').bind(b.id, content, Date.now()).run();
  await audit(env, request, 'prompt.save', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
}
async function adminOrders({ env }) {
  const rows = (await env.DB.prepare('SELECT ref,email,items,usd_total,ngn_kobo,rate,status,note,created_at,paid_at FROM orders ORDER BY created_at DESC LIMIT 100').all()).results;
  const T = await titlesFor(env, rows.flatMap((r) => JSON.parse(r.items)));
  return json({ orders: rows.map((r) => ({ ...r, ngn: r.ngn_kobo / 100, currency: chargeOf(r).currency, charged: chargeOf(r).minor / 100, items: JSON.parse(r.items).map((i) => T.get(i).t) })) });
}

// ---------- Vault: customer accounts by email link ----------
const VCOOKIE = 'ibj_vault';
const isBook = (id) => /-(pdf|book)-\d+$/.test(id);
const kindOf = (id) => (isBook(id) ? 'book' : /-vid-\d+$/.test(id) ? 'video' : /-story-\d+$/.test(id) ? 'story' : /-pack-\d+$/.test(id) ? 'pack' : 'image');
// Platforms offered for each kind of prompt. Add more here later; custom ones saved in admin also appear.
const PLATFORMS = {
  image: [['chatgpt', 'ChatGPT'], ['gemini', 'Google Gemini'], ['other', 'Other image tools']],
  video: [],
  story: [],
  pack: [],
};
const HOWTO = {
  chatgpt: 'Open ChatGPT, start a new chat, paste the prompt and send it. If you want changes, ask for one adjustment at a time.',
  gemini: 'Open Google Gemini, start a new chat, paste the prompt and send it. Ask for small changes one at a time.',
  flow: 'Open Google Flow, start a new project, choose video generation, paste the prompt and generate. Short clips usually look best.',
  other: 'Open your AI tool, paste the prompt and generate. If the result is not right, change one detail at a time.',
};
const vaultCookie = (tok) => `${VCOOKIE}=${tok}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`;
async function newSession(env, customerId) {
  const tok = rand(32);
  await env.DB.prepare('INSERT INTO vault_sessions(th,customer_id,exp) VALUES(?,?,?)').bind(await sha256(tok), customerId, Date.now() + 30 * 864e5).run();
  return tok;
}
async function upsertCustomer(env, email) {
  const now = Date.now();
  await env.DB.prepare('INSERT INTO customers(email,created_at,last_login) VALUES(?,?,?) ON CONFLICT(email) DO UPDATE SET last_login=excluded.last_login').bind(email, now, now).run();
  return await env.DB.prepare('SELECT * FROM customers WHERE email=?').bind(email).first();
}
async function vaultCustomer(request, env) {
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + VCOOKIE + '=([a-f0-9]{64})'));
  if (!m) return null;
  const s = await env.DB.prepare('SELECT s.customer_id AS id,c.email AS email FROM vault_sessions s JOIN customers c ON c.id=s.customer_id WHERE s.th=? AND s.exp>?').bind(await sha256(m[1]), Date.now()).first();
  return s ? { id: s.id, email: s.email } : null;
}
async function sendMail(env, to, subject, text) {
  if (!env.BREVO_API_KEY || !env.NOTIFY_FROM) return false;
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ sender: { name: 'IBJSTUDIO', email: env.NOTIFY_FROM }, to: [{ email: to }], subject, textContent: text }) });
    return r.ok;
  } catch { return false; }
}
async function owns(env, email, id) {
  const rows = (await env.DB.prepare("SELECT items FROM orders WHERE email=? AND status='paid'").bind(email).all()).results;
  return rows.some((o) => JSON.parse(o.items).includes(id));
}
async function vaultRequestLink({ request, env, waitUntil }) {
  if (!env.BREVO_API_KEY || !env.NOTIFY_FROM) return json({ error: 'Email sign-in is not switched on yet. Please message us from the chat button.' }, 503);
  if (!(await limit(env, 'vl:' + (await ipHash(request, env)), 6, 3600))) return json({ error: 'Too many requests. Please try again later.' }, 429);
  const b = await readJSON(request, 2000);
  const email = clean(b.email, 254).toLowerCase();
  if (!validEmail(email)) return json({ error: 'Please enter a valid email address.' }, 400);
  const reply = { ok: true, message: 'If this email has purchases, a vault link is on its way. Check your inbox and spam folder.' };
  if (!(await limit(env, 'vle:' + (await sha256(email)).slice(0, 20), 3, 3600))) return json(reply);
  const has = await env.DB.prepare("SELECT 1 AS x FROM orders WHERE email=? AND status='paid' LIMIT 1").bind(email).first();
  if (has) {
    const tok = rand(32);
    await env.DB.prepare('INSERT INTO login_links(th,email,exp,used) VALUES(?,?,?,0)').bind(await sha256(tok), email, Date.now() + 20 * 60e3).run();
    const link = new URL(request.url).origin + '/vault?token=' + tok;
    const p = sendMail(env, email, 'Your IBJSTUDIO vault link', 'Welcome back, IBJer.\n\nOpen your vault: ' + link + '\n\nThis link works once and expires in 20 minutes. If you did not ask for it, you can ignore this email.');
    if (waitUntil) waitUntil(p); else await p;
  }
  return json(reply);
}
async function vaultLogin({ request, env }) {
  const b = await readJSON(request, 2000);
  const tok = String(b.token || '');
  if (!/^[a-f0-9]{64}$/.test(tok)) return json({ error: 'This link is not valid.' }, 400);
  if (!(await limit(env, 'vlg:' + (await ipHash(request, env)), 20, 3600))) return json({ error: 'Too many attempts.' }, 429);
  const th = await sha256(tok);
  const row = await env.DB.prepare('SELECT * FROM login_links WHERE th=?').bind(th).first();
  if (!row || row.used || row.exp < Date.now()) return json({ error: 'This link has expired or was already used. Please request a new one.' }, 400);
  const u = await env.DB.prepare('UPDATE login_links SET used=1 WHERE th=? AND used=0').bind(th).run();
  if (u.meta.changes === 0) return json({ error: 'This link has expired or was already used. Please request a new one.' }, 400);
  const c = await upsertCustomer(env, row.email);
  return json({ ok: true }, 200, { 'set-cookie': vaultCookie(await newSession(env, c.id)) });
}
async function vaultLogout({ request, env }) {
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + VCOOKIE + '=([a-f0-9]{64})'));
  if (m) await env.DB.prepare('DELETE FROM vault_sessions WHERE th=?').bind(await sha256(m[1])).run();
  return json({ ok: true }, 200, { 'set-cookie': `${VCOOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0` });
}
async function vaultMe({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const rows = (await env.DB.prepare("SELECT ref,items,usd_total,ngn_kobo,rate,paid_at FROM orders WHERE email=? AND status='paid' ORDER BY paid_at DESC").bind(c.email).all()).results;
  const T = await titlesFor(env, rows.flatMap((o) => JSON.parse(o.items)));
  const purchases = rows.map((o) => ({ ref: o.ref, at: o.paid_at, usd: o.usd_total, ngn: o.ngn_kobo / 100, currency: chargeOf(o).currency, charged: chargeOf(o).minor / 100, items: JSON.parse(o.items).map((id) => ({ id, title: T.get(id).t, kind: T.get(id).kind })) }));
  const seen = new Map();
  purchases.forEach((p) => p.items.forEach((i) => { if (!seen.has(i.id)) seen.set(i.id, { ...i, at: p.at }); }));
  const items = [...seen.values()];
  const books = [];
  for (const i of items.filter((x) => x.kind === 'book')) {
    const b = await env.DB.prepare('SELECT title,author,cover FROM books WHERE product_id=?').bind(i.id).first();
    books.push({ id: i.id, title: b?.title || i.title, author: b?.author || '', cover: b?.cover || '', ready: !!b });
  }
  const prompts = items.filter((x) => x.kind !== 'book');
  let member = null, creator = null, signature = null;
  try {
    const idr = await env.DB.prepare('SELECT code,founding FROM ibj_ids WHERE customer_id=?').bind(c.id).first();
    const pr = await env.DB.prepare('SELECT display_name,level FROM member_profiles WHERE customer_id=?').bind(c.id).first();
    if (idr) member = { code: idr.code, founding: !!idr.founding, name: pr?.display_name || '', level: pr?.level || 'classic' };
    const sg = await env.DB.prepare('SELECT alias,country,city,hidden FROM map_signatures WHERE customer_id=?').bind(c.id).first();
    signature = sg ? { alias: sg.alias, country: sg.country, city: sg.city || '', hidden: !!sg.hidden } : null;
    const cr = await env.DB.prepare('SELECT status FROM creators WHERE customer_id=?').bind(c.id).first();
    creator = { approved: !!cr && cr.status === 'approved' };
    if (prompts.length) {
      const ids = prompts.map((p) => p.id);
      const rows = (await env.DB.prepare('SELECT product_id,COUNT(*) AS n FROM prompt_variants WHERE platform<>\'midjourney\' AND product_id IN (' + ids.map(() => '?').join(',') + ') GROUP BY product_id').bind(...ids).all()).results;
      const m = new Map(rows.map((r) => [r.product_id, r.n]));
      prompts.forEach((p) => { p.ai = m.get(p.id) || 0; });
    }
  } catch (e) { /* new tables not created yet: the vault still works */ }
  return json({ email: c.email, prompts, books, purchases, member, creator, signature });
}
async function vaultPrompt({ request, env }, url) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const id = url.searchParams.get('id') || '';
  const prod = await productOf(env, id);
  if (!prod || !(await owns(env, c.email, id))) return json({ error: 'Not found' }, 404);
  const kind = kindOf(id);
  if (kind === 'book') return json({ error: 'This item is a book.' }, 400);
  const orig = await env.DB.prepare('SELECT content FROM prompts WHERE product_id=?').bind(id).first();
  const vars = (await env.DB.prepare('SELECT platform,label,content,instructions FROM prompt_variants WHERE product_id=?').bind(id).all()).results;
  const have = new Map(vars.map((v) => [v.platform, v]));
  const platforms = (PLATFORMS[kind] || []).map(([slug, label]) => ({ slug, label, ready: have.has(slug) }));
  for (const v of vars) if (kind === 'image' && v.platform !== 'midjourney' && !platforms.some((p) => p.slug === v.platform)) platforms.push({ slug: v.platform, label: v.label || v.platform, ready: true });
  const sel = url.searchParams.get('platform');
  let adapted = null, instructions = null, label = null;
  const chosen = sel && platforms.find((p) => p.slug === sel);
  if (chosen) { const v = have.get(sel); label = chosen.label; instructions = (v && v.instructions) || HOWTO[sel] || HOWTO.other; adapted = v ? v.content : null; }
  return json({ id, title: prod.t, kind, original: orig ? orig.content : null, platforms, selected: chosen ? sel : null, label, adapted, instructions });
}
// file type from the first base64 characters: PDF, Word .docx, old Word .doc
const fileKind = (b64) => b64.startsWith('JVBER') ? ['pdf', 'application/pdf'] : b64.startsWith('UEsDB') ? ['docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'] : b64.startsWith('0M8R4') ? ['doc', 'application/msword'] : null;
async function vaultBook({ request, env }, url) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const id = url.searchParams.get('id') || '';
  if (!isBook(id) || !(await productOf(env, id)) || !(await owns(env, c.email, id))) return json({ error: 'Not found' }, 404);
  const b = await env.DB.prepare("SELECT title,author,blurb,cover,body,(pdf_b64 IS NOT NULL AND pdf_b64<>'') AS has_pdf FROM books WHERE product_id=?").bind(id).first();
  if (!b) return json({ error: 'This book is being prepared. Please check back soon.' }, 404);
  return json({ id, title: b.title, author: b.author, blurb: b.blurb, cover: b.cover, body: b.body || '', hasPdf: !!b.has_pdf });
}
async function vaultBookPdf({ request, env }, url) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const id = url.searchParams.get('id') || '';
  if (!isBook(id) || !(await productOf(env, id)) || !(await owns(env, c.email, id))) return json({ error: 'Not found' }, 404);
  const b = await env.DB.prepare('SELECT title,pdf_b64 FROM books WHERE product_id=?').bind(id).first();
  if (!b || !b.pdf_b64) return json({ error: 'The download is not ready yet.' }, 404);
  const bin = atob(b.pdf_b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const name = String(b.title || 'book').replace(/[^A-Za-z0-9 _-]/g, '').trim().replace(/\s+/g, '-') || 'book';
  return new Response(bytes, { headers: { 'content-type': (fileKind(b.pdf_b64) || ['pdf', 'application/pdf'])[1], 'content-disposition': `attachment; filename="${name}.${(fileKind(b.pdf_b64) || ['pdf'])[0]}"`, 'cache-control': 'private, no-store' } });
}
async function adminVariants({ request, env }, url) {
  if (request.method === 'GET') {
    const id = url.searchParams.get('id');
    if (!(await productOf(env, id))) return json({ error: 'Unknown product' }, 404);
    return json({ id, kind: kindOf(id), standard: PLATFORMS[kindOf(id)] || [], variants: kindOf(id) !== 'image' ? [] : (await env.DB.prepare('SELECT platform,label,content,instructions FROM prompt_variants WHERE product_id=?').bind(id).all()).results.filter((v) => v.platform !== 'midjourney') });
  }
  const b = await readJSON(request, 60000);
  const platform = clean(b.platform, 30).toLowerCase();
  if (!(await productOf(env, b.id)) || isBook(b.id)) return json({ error: 'Unknown product' }, 404);
  if (kindOf(b.id) !== 'image') return json({ error: 'AI versions are only for picture prompts. Video prompts and stories are delivered as one original prompt.' }, 400);
  if (platform === 'midjourney') return json({ error: 'That platform is no longer supported.' }, 400);
  if (!/^[a-z0-9-]{2,30}$/.test(platform)) return json({ error: 'Platform name: letters, numbers and dashes only.' }, 400);
  const content = clean(b.content, 20000);
  if (!content) await env.DB.prepare('DELETE FROM prompt_variants WHERE product_id=? AND platform=?').bind(b.id, platform).run();
  else await env.DB.prepare('INSERT INTO prompt_variants(product_id,platform,label,content,instructions,updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT(product_id,platform) DO UPDATE SET label=excluded.label,content=excluded.content,instructions=excluded.instructions,updated_at=excluded.updated_at').bind(b.id, platform, clean(b.label, 60), content, clean(b.instructions, 1000), Date.now()).run();
  await audit(env, request, 'ai-version.save', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
}
async function adminBooks({ request, env }) {
  if (request.method === 'GET') {
    const have = new Map((await env.DB.prepare("SELECT product_id,title,author,blurb,cover,length(body) AS chars,(pdf_b64 IS NOT NULL AND pdf_b64<>'') AS pdf FROM books").all()).results.map((r) => [r.product_id, r]));
    return json({ books: (await allProducts(env)).filter((p) => isBook(p.id)).map((p) => ({ id: p.id, catalogTitle: p.title, saved: have.get(p.id) || null })) });
  }
  const b = await readJSON(request, 2800000);
  if (!(await productOf(env, b.id)) || !isBook(b.id)) return json({ error: 'Unknown book product' }, 404);
  const title = clean(b.title, 200), body = String(b.body ?? '').slice(0, 900000);
  if (!title) return json({ error: 'A title is required.' }, 400);
  let pdf = b.pdf_b64 ? String(b.pdf_b64) : null;
  if (pdf && (pdf.length > 1900000 || !/^[A-Za-z0-9+/=]+$/.test(pdf))) return json({ error: 'The PDF is too large (limit about 1.4 MB) or invalid.' }, 400);
  let cover = clean(b.cover, 200);
  if (!cover && (await env.DB.prepare('SELECT 1 AS x FROM site_images WHERE id=?').bind('book-' + b.id).first())) cover = '/api/img?id=book-' + b.id;
  const prev = await env.DB.prepare('SELECT pdf_b64 FROM books WHERE product_id=?').bind(b.id).first();
  if (!pdf && prev) pdf = prev.pdf_b64;
  await env.DB.prepare('INSERT INTO books(product_id,title,author,blurb,cover,body,pdf_b64,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(product_id) DO UPDATE SET title=excluded.title,author=excluded.author,blurb=excluded.blurb,cover=excluded.cover,body=excluded.body,pdf_b64=excluded.pdf_b64,updated_at=excluded.updated_at').bind(b.id, title, clean(b.author, 120), clean(b.blurb, 3000), cover, body, pdf, Date.now()).run();
  await audit(env, request, 'book.save', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
}

// ---------- IBJer ID, profile, card templates, marketplace (members area) ----------
const FOUNDING_LIMIT = 100; // the first 100 qualifying customers
const FOUNDING_MIN_USD = 0; // smallest verified purchase (USD) that counts toward Founding. 0 = any verified purchase.
async function ensureReferralCode(env, customerId) {
  const have = await env.DB.prepare('SELECT code FROM referral_codes WHERE customer_id=?').bind(customerId).first();
  if (have) return have.code;
  for (let i = 0; i < 6; i++) {
    const code = 'IBJ-' + rand(3).toUpperCase();
    try { await env.DB.prepare('INSERT INTO referral_codes(customer_id,code,created_at) VALUES(?,?,?)').bind(customerId, code, Date.now()).run(); return code; } catch { /* duplicate: try another */ }
  }
  return null;
}
// One permanent ID per customer: IBJ-YY-00001. Sequence restarts each year. Uniqueness is enforced by the database (UNIQUE year+seq, UNIQUE customer).
async function assignIbjId(env, customerId, orderRef, usd) {
  const have = await env.DB.prepare('SELECT * FROM ibj_ids WHERE customer_id=?').bind(customerId).first();
  if (have) return have;
  const year = new Date().getUTCFullYear(), yy = String(year).slice(-2);
  const qualifies = Number(usd) >= FOUNDING_MIN_USD ? 1 : 0;
  for (let attempt = 0; attempt < 8; attempt++) {
    const n = (await env.DB.prepare('SELECT COALESCE(MAX(seq),0)+1 AS n FROM ibj_ids WHERE year=?').bind(year).first()).n;
    const code = `IBJ-${yy}-${String(n).padStart(5, '0')}`;
    try {
      await env.DB.prepare('INSERT INTO ibj_ids(customer_id,year,seq,code,founding,qualifying_ref,created_at) VALUES(?,?,?,?, CASE WHEN ?>0 AND (SELECT COUNT(*) FROM ibj_ids WHERE founding=1)<? THEN 1 ELSE 0 END, ?,?)').bind(customerId, year, n, code, qualifies, FOUNDING_LIMIT, orderRef, Date.now()).run();
      break;
    } catch {
      const again = await env.DB.prepare('SELECT * FROM ibj_ids WHERE customer_id=?').bind(customerId).first();
      if (again) return again;
    }
  }
  const row = await env.DB.prepare('SELECT * FROM ibj_ids WHERE customer_id=?').bind(customerId).first();
  if (row) await ensureReferralCode(env, customerId);
  return row;
}
async function awardForOrder(env, order) {
  try { const c = await upsertCustomer(env, order.email); return await assignIbjId(env, c.id, order.ref, order.usd_total); }
  catch (e) { console.error('id award failed:', e && e.message); return null; }
}
async function vaultOrderLogin({ request, env }) {
  if (!(await limit(env, 'vo:' + (await ipHash(request, env)), 10, 3600))) return json({ error: 'Too many attempts. Please try again later.' }, 429);
  const b = await readJSON(request, 2000);
  const email = clean(b.email, 254).toLowerCase(), ref = clean(b.ref, 80);
  const order = validEmail(email) ? await getOrder(env, ref) : null;
  if (!order || order.status !== 'paid' || order.email !== email) return json({ error: 'We could not find a paid order with those details.' }, 400);
  const c = await upsertCustomer(env, email);
  return json({ ok: true }, 200, { 'set-cookie': vaultCookie(await newSession(env, c.id)) });
}
async function vaultProfile({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const b = await readJSON(request, 1000);
  const name = clean(b.display_name, 40);
  if (!/^[\p{L}\p{N} ._'-]{2,40}$/u.test(name)) return json({ error: 'Use 2 to 40 letters, numbers or spaces for the name on your card.' }, 400);
  await env.DB.prepare("INSERT INTO member_profiles(customer_id,display_name,level,updated_at) VALUES(?,?,'classic',?) ON CONFLICT(customer_id) DO UPDATE SET display_name=excluded.display_name,updated_at=excluded.updated_at").bind(c.id, name, Date.now()).run();
  return json({ ok: true });
}
async function vaultCard({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const idr = await env.DB.prepare('SELECT code,founding,created_at FROM ibj_ids WHERE customer_id=?').bind(c.id).first();
  if (!idr) return json({ member: null, template: null });
  const pr = await env.DB.prepare('SELECT display_name,level FROM member_profiles WHERE customer_id=?').bind(c.id).first();
  const level = pr?.level || 'classic', kind = idr.founding ? 'founding' : 'standard';
  const t = await env.DB.prepare('SELECT image_path,layout FROM card_templates WHERE level=? AND kind=? AND active=1').bind(level, kind).first();
  return json({ member: { code: idr.code, founding: !!idr.founding, name: pr?.display_name || '', level, joined: idr.created_at }, template: t ? { kind, image: t.image_path, layout: JSON.parse(t.layout) } : null });
}
async function marketplaceProducts({ env }) {
  try {
    const rows = (await env.DB.prepare("SELECT cp.id,cp.title,cp.description,cp.category,cp.price_usd,cp.image,c.display_name AS creator FROM creator_products cp JOIN creators c ON c.customer_id=cp.creator_id WHERE cp.status='approved' AND c.status='approved' ORDER BY cp.created_at DESC LIMIT 200").all()).results;
    return json({ products: rows });
  } catch { return json({ products: [] }); }
}
async function adminCards({ request, env }) {
  if (request.method === 'GET') return json({ templates: (await env.DB.prepare('SELECT level,kind,image_path,layout,active FROM card_templates ORDER BY level,kind').all()).results });
  const b = await readJSON(request, 4000);
  const level = clean(b.level, 20).toLowerCase(), kind = clean(b.kind, 20);
  if (!/^[a-z]{3,20}$/.test(level) || !['standard', 'founding'].includes(kind)) return json({ error: 'Choose a level and a card kind.' }, 400);
  const path = clean(b.image_path, 120);
  if (!(/^\/?[A-Za-z0-9._\/-]{1,120}$/.test(path) && !path.includes('..')) && !/^\/api\/img\?id=card-[a-z0-9-]{3,80}$/.test(path)) return json({ error: 'Image path looks wrong.' }, 400);
  let layout;
  try { layout = typeof b.layout === 'string' ? JSON.parse(b.layout) : b.layout; } catch { return json({ error: 'Layout is not valid JSON.' }, 400); }
  const okBox = (o) => o && ['x', 'y', 'size'].every((k) => typeof o[k] === 'number' && isFinite(o[k]));
  if (!layout || typeof layout.width !== 'number' || typeof layout.height !== 'number' || !okBox(layout.name) || !okBox(layout.id)) return json({ error: 'Layout needs width, height, name{x,y,size} and id{x,y,size}.' }, 400);
  const okRect = (o) => o && ['x', 'y', 'w', 'h'].every((k) => typeof o[k] === 'number' && isFinite(o[k]));
  if ((layout.date && !okBox(layout.date)) || (layout.photo && !okRect(layout.photo))) return json({ error: 'date needs x,y,size and photo needs x,y,w,h.' }, 400);
  await env.DB.prepare('INSERT INTO card_templates(level,kind,image_path,layout,active,updated_at) VALUES(?,?,?,?,1,?) ON CONFLICT(level,kind) DO UPDATE SET image_path=excluded.image_path,layout=excluded.layout,active=1,updated_at=excluded.updated_at').bind(level, kind, path, JSON.stringify(layout), Date.now()).run();
  await audit(env, request, 'card.save', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
}
async function adminMembers({ request, env }) {
  if (request.method === 'POST') {
    const b = await readJSON(request, 500);
    if (b.action !== 'backfill') return json({ error: 'Unknown action' }, 400);
    // give IDs to customers who paid before this system existed, in the order they first paid
    const rows = (await env.DB.prepare("SELECT email,MIN(paid_at) AS first_paid,ref,usd_total FROM orders WHERE status='paid' GROUP BY email ORDER BY first_paid ASC").all()).results;
    let n = 0;
    for (const r of rows) { const c = await upsertCustomer(env, r.email); const had = await env.DB.prepare('SELECT 1 AS x FROM ibj_ids WHERE customer_id=?').bind(c.id).first(); if (!had) { await assignIbjId(env, c.id, r.ref, r.usd_total); n++; } }
    return json({ ok: true, assigned: n });
  }
  const used = (await env.DB.prepare('SELECT COUNT(*) AS n FROM ibj_ids WHERE founding=1').first()).n;
  const rows = (await env.DB.prepare('SELECT i.code,i.founding,i.created_at,c.email,p.display_name FROM ibj_ids i JOIN customers c ON c.id=i.customer_id LEFT JOIN member_profiles p ON p.customer_id=i.customer_id ORDER BY i.created_at DESC LIMIT 300').all()).results;
  return json({ foundingUsed: used, foundingLimit: FOUNDING_LIMIT, members: rows });
}

// ---------- IBJers World Map ----------
const MAP_COUNTRIES = new Set(["Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barb.", "Argentina", "Armenia", "Aruba", "Ashmore and Cartier Is.", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herz.", "Botswana", "Br. Indian Ocean Ter.", "Brazil", "British Virgin Is.", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Cayman Is.", "Central African Rep.", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Cook Is.", "Costa Rica", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Côte d'Ivoire", "Dem. Rep. Congo", "Denmark", "Djibouti", "Dominica", "Dominican Rep.", "Ecuador", "Egypt", "El Salvador", "Eq. Guinea", "Eritrea", "Estonia", "Ethiopia", "Faeroe Is.", "Falkland Is.", "Fiji", "Finland", "Fr. Polynesia", "Fr. S. Antarctic Lands", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Greenland", "Grenada", "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard I. and McDonald Is.", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indian Ocean Ter.", "Indonesia", "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macao", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Is.", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique", "Myanmar", "N. Cyprus", "N. Mariana Is.", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn Is.", "Poland", "Portugal", "Puerto Rico", "Qatar", "Romania", "Russia", "Rwanda", "S. Geo. and the Is.", "S. Sudan", "Saint Helena", "Saint Lucia", "Samoa", "San Marino", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Siachen Glacier", "Sierra Leone", "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Is.", "Somalia", "Somaliland", "South Africa", "South Korea", "Spain", "Sri Lanka", "St-Barthélemy", "St-Martin", "St. Kitts and Nevis", "St. Pierre and Miquelon", "St. Vin. and Gren.", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "São Tomé and Principe", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Is.", "U.S. Virgin Is.", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States of America", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican", "Venezuela", "Vietnam", "W. Sahara", "Wallis and Futuna Is.", "Yemen", "Zambia", "Zimbabwe", "eSwatini", "Åland"]);
const MAP_BLOCK = /(fuck|shit|bitch|cunt|nigg|fagg|rape|nazi|hitler|whore|slut|porn|pussy|http|www\.|\.com|@)/i;
const MAP_RESERVED = /^(ibjstudio|ibj studio|ibj|admin|administrator|founder|support|official|moderator|staff)$/i;
async function communityStats(env) {
  const a = await env.DB.prepare('SELECT COUNT(*) AS n FROM ibj_ids').first();
  const b = await env.DB.prepare('SELECT COUNT(DISTINCT country) AS n, COUNT(*) AS s FROM map_signatures WHERE hidden=0').first();
  return { ibjers: a.n, countries: b.n, signatures: b.s };
}
async function mapStats({ env }) { try { return json(await communityStats(env)); } catch { return json({ ibjers: 0, countries: 0, signatures: 0 }); } }
async function mapPublic({ env }) {
  let rows = [];
  try { rows = (await env.DB.prepare('SELECT s.alias,s.country,s.city,s.lat,s.lon,COALESCE(i.founding,0) AS f FROM map_signatures s LEFT JOIN ibj_ids i ON i.customer_id=s.customer_id WHERE s.hidden=0 ORDER BY s.updated_at DESC LIMIT 3000').all()).results; } catch { /* table not created yet */ }
  let stats = { ibjers: 0, countries: 0, signatures: 0 };
  try { stats = await communityStats(env); } catch { /* ignore */ }
  return json({ ...stats, signatures: rows.map((r) => ({ a: r.alias, c: r.country, t: r.city || '', y: r.lat, x: r.lon, f: r.f ? 1 : 0 })), count: rows.length });
}
async function vaultSignatureGet({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const idr = await env.DB.prepare('SELECT 1 AS x FROM ibj_ids WHERE customer_id=?').bind(c.id).first();
  if (!idr) return json({ eligible: false, signature: null });
  const s = await env.DB.prepare('SELECT alias,country,city,lat,lon,hidden FROM map_signatures WHERE customer_id=?').bind(c.id).first();
  return json({ eligible: true, signature: s ? { alias: s.alias, country: s.country, city: s.city || '', lat: s.lat, lon: s.lon, hidden: !!s.hidden } : null });
}
async function vaultSignatureSave({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const idr = await env.DB.prepare('SELECT 1 AS x FROM ibj_ids WHERE customer_id=?').bind(c.id).first();
  if (!idr) return json({ error: 'The map is for IBJers. It unlocks after your first verified purchase.' }, 403);
  if (!(await limit(env, 'sig:' + c.id, 12, 86400))) return json({ error: 'You have changed your signature many times today. Please try again tomorrow.' }, 429);
  const b = await readJSON(request, 2000);
  const alias = clean(b.alias, 24), country = clean(b.country, 60), city = clean(b.city, 40);
  if (!/^[\p{L}\p{N} ._'-]{2,24}$/u.test(alias) || MAP_BLOCK.test(alias) || MAP_RESERVED.test(alias.trim())) return json({ error: 'Choose initials or a nickname of 2 to 24 letters or numbers. Please keep it friendly.' }, 400);
  if (!MAP_COUNTRIES.has(country)) return json({ error: 'Please choose your country from the list.' }, 400);
  if (city && (!/^[\p{L}\p{N} .,'-]{2,40}$/u.test(city) || MAP_BLOCK.test(city))) return json({ error: 'City name looks wrong. Leave it empty if you prefer.' }, 400);
  const lat = Number(b.lat), lon = Number(b.lon);
  if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 85 || Math.abs(lon) > 180) return json({ error: 'Please choose a place on the map.' }, 400);
  // Privacy: the spot is rounded to roughly 25 km and nudged slightly, so nobody can be located exactly and markers do not sit on top of each other.
  const h = await sha256('map:' + c.id);
  const jy = (parseInt(h.slice(0, 4), 16) / 65535 - 0.5) * 0.6, jx = (parseInt(h.slice(4, 8), 16) / 65535 - 0.5) * 0.6;
  const la = Math.max(-84, Math.min(84, Math.round(lat * 4) / 4 + jy)), lo = Math.max(-179.5, Math.min(179.5, Math.round(lon * 4) / 4 + jx));
  const now = Date.now();
  await env.DB.prepare('INSERT INTO map_signatures(customer_id,alias,country,city,lat,lon,hidden,created_at,updated_at) VALUES(?,?,?,?,?,?,0,?,?) ON CONFLICT(customer_id) DO UPDATE SET alias=excluded.alias,country=excluded.country,city=excluded.city,lat=excluded.lat,lon=excluded.lon,updated_at=excluded.updated_at').bind(c.id, alias, country, city, Math.round(la * 100) / 100, Math.round(lo * 100) / 100, now, now).run();
  return json({ ok: true });
}
async function vaultSignatureRemove({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  await env.DB.prepare('DELETE FROM map_signatures WHERE customer_id=?').bind(c.id).run();
  return json({ ok: true });
}
async function adminMap({ request, env }) {
  if (request.method === 'POST') {
    const b = await readJSON(request, 1000);
    const idr = await env.DB.prepare('SELECT customer_id FROM ibj_ids WHERE code=?').bind(clean(b.code, 20)).first();
    if (!idr) return json({ error: 'Unknown IBJ ID' }, 404);
    if (b.action === 'delete') await env.DB.prepare('DELETE FROM map_signatures WHERE customer_id=?').bind(idr.customer_id).run();
    else if (b.action === 'hide' || b.action === 'show') await env.DB.prepare('UPDATE map_signatures SET hidden=? WHERE customer_id=?').bind(b.action === 'hide' ? 1 : 0, idr.customer_id).run();
    else return json({ error: 'Unknown action' }, 400);
    await audit(env, request, 'map.moderate', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
  }
  const rows = (await env.DB.prepare('SELECT i.code,c.email,s.alias,s.country,s.city,s.hidden,s.updated_at FROM map_signatures s JOIN ibj_ids i ON i.customer_id=s.customer_id JOIN customers c ON c.id=s.customer_id ORDER BY s.updated_at DESC LIMIT 300').all()).results;
  return json({ signatures: rows, stats: await communityStats(env) });
}

// ---------- Picture uploads from the admin page (book covers, card artwork) ----------
async function adminImage({ request, env }) {
  const b = await readJSON(request, 2900000);
  const id = clean(b.id, 90);
  if (!/^((book|card|media-cover)-[a-z0-9-]{3,80}|watermark)$/.test(id)) return json({ error: 'Unknown picture slot.' }, 400);
  if (id.startsWith('book-') && !(await productOf(env, id.slice(5)))) return json({ error: 'Unknown book.' }, 404);
  if (b.remove) {
    await env.DB.prepare('DELETE FROM site_images WHERE id=?').bind(id).run();
    if (id.startsWith('book-')) await env.DB.prepare("UPDATE books SET cover='' WHERE product_id=?").bind(id.slice(5)).run();
    await audit(env, request, 'image.remove', id, '');
    return json({ ok: true });
  }
  const mime = String(b.mime || ''), data = String(b.data_b64 || '');
  const sig = { 'image/jpeg': '/9j/', 'image/png': 'iVBOR', 'image/webp': 'UklGR' }[mime];
  if (id === 'watermark' && mime === 'image/jpeg') return json({ error: 'The watermark must be a PNG or WebP picture, so it can be see-through.' }, 400);
  if (!sig || !data.startsWith(sig) || !/^[A-Za-z0-9+/=]+$/.test(data) || data.length > (id === 'watermark' ? 560000 : 1950000)) return json({ error: id === 'watermark' ? 'Please use a PNG or WebP watermark under about 400 KB.' : 'Please use a JPG, PNG or WebP picture under about 1.4 MB.' }, 400);
  const now2 = Date.now();
  await env.DB.prepare('INSERT INTO site_images(id,mime,data_b64,updated_at) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET mime=excluded.mime,data_b64=excluded.data_b64,updated_at=excluded.updated_at').bind(id, mime, data, now2).run();
  const url = '/api/img?id=' + id + (id === 'watermark' || id.startsWith('media-cover-') ? '&v=' + now2 : '');
  if (id.startsWith('book-')) await env.DB.prepare('UPDATE books SET cover=? WHERE product_id=?').bind(url, id.slice(5)).run();
  await audit(env, request, 'image.upload', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true, url });
}
async function serveImage({ env, request }, url) {
  const id = url.searchParams.get('id') || '';
  if (!/^((book|card|media)-[a-z0-9-]{3,80}|watermark)$/.test(id)) return json({ error: 'Not found' }, 404);
  const r = await env.DB.prepare('SELECT mime,data_b64,updated_at FROM site_images WHERE id=?').bind(id).first();
  if (!r) return json({ error: 'Not found' }, 404);
  const etag = 'W/"' + (r.updated_at || 0) + '"';
  if (request && request.headers && request.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: { etag, 'cache-control': 'public, max-age=300' } });
  const bin = atob(r.data_b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { 'content-type': r.mime, etag, 'cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' } });
}

// ---------- Stage A: on-site reviews (verified buyers only, approved by the admin) and editable site text ----------
const REVIEW_STATUS = ['pending', 'approved', 'rejected', 'removed'];
async function isVerifiedBuyer(env, email) {
  return !!(await env.DB.prepare("SELECT 1 AS x FROM orders WHERE email=? AND status='paid' LIMIT 1").bind(email).first());
}
async function reviewsPublic({ env }) {
  let rows = [], stats = { count: 0, average: 0 };
  try {
    rows = (await env.DB.prepare("SELECT name,rating,body,created_at FROM reviews WHERE status='approved' ORDER BY COALESCE(decided_at,created_at) DESC LIMIT 200").all()).results;
    const a = await env.DB.prepare("SELECT COUNT(*) AS n, AVG(rating) AS a FROM reviews WHERE status='approved'").first();
    stats = { count: a.n, average: a.n ? Math.round(a.a * 10) / 10 : 0 };
  } catch { /* reviews table not created yet */ }
  return json({ ...stats, reviews: rows.map((r) => ({ name: r.name, rating: r.rating, body: r.body, at: r.created_at })) });
}
async function reviewMine({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  const eligible = await isVerifiedBuyer(env, c.email);
  const rv = await env.DB.prepare('SELECT name,rating,body,status FROM reviews WHERE customer_id=?').bind(c.id).first();
  const prof = await env.DB.prepare('SELECT display_name FROM member_profiles WHERE customer_id=?').bind(c.id).first();
  return json({ eligible, review: rv || null, suggestedName: prof?.display_name || '' });
}
async function reviewSave({ request, env, waitUntil }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  if (!(await isVerifiedBuyer(env, c.email))) return json({ error: 'Reviews are for verified buyers. They unlock after your first confirmed purchase.' }, 403);
  if (!(await limit(env, 'rv:' + c.id, 6, 86400))) return json({ error: 'You have changed your review many times today. Please try again tomorrow.' }, 429);
  const b = await readJSON(request, 4000);
  const name = clean(b.name, 30), body = clean(b.body, 900), rating = Number(b.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: 'Please choose a rating from 1 to 5 stars.' }, 400);
  if (!/^[\p{L}\p{N} ._'-]{2,30}$/u.test(name) || MAP_BLOCK.test(name) || MAP_RESERVED.test(name.trim())) return json({ error: 'Choose a first name, initials or nickname of 2 to 30 letters. Please keep it friendly.' }, 400);
  if (body.length < 20) return json({ error: 'Please write at least a sentence (20 characters) about your experience.' }, 400);
  if (MAP_BLOCK.test(body)) return json({ error: 'Please keep your review friendly and leave out links and email addresses.' }, 400);
  const now = Date.now();
  await env.DB.prepare("INSERT INTO reviews(customer_id,name,rating,body,status,created_at,updated_at) VALUES(?,?,?,?, 'pending',?,?) ON CONFLICT(customer_id) DO UPDATE SET name=excluded.name,rating=excluded.rating,body=excluded.body,status='pending',updated_at=excluded.updated_at,decided_at=NULL").bind(c.id, name, rating, body, now, now).run();
  const p = notifyAdmin(env, 'New IBJSTUDIO review waiting for approval', 'A verified buyer left a ' + rating + '-star review.\n\n"' + body.slice(0, 300) + '"\n\nOpen your admin page, then the Reviews tab, to approve or reject it.');
  if (waitUntil) waitUntil(p); else await p;
  return json({ ok: true, status: 'pending' });
}
async function reviewRemoveOwn({ request, env }) {
  const c = await vaultCustomer(request, env);
  if (!c) return json({ error: 'Please sign in.' }, 401);
  await env.DB.prepare('DELETE FROM reviews WHERE customer_id=?').bind(c.id).run();
  return json({ ok: true });
}
async function adminReviews({ request, env }) {
  if (request.method === 'POST') {
    const b = await readJSON(request, 600);
    const id = Number(b.id);
    const map = { approve: 'approved', reject: 'rejected', remove: 'removed', pending: 'pending' };
    if (!Number.isInteger(id) || !map[b.action]) return json({ error: 'Unknown action' }, 400);
    const u = await env.DB.prepare('UPDATE reviews SET status=?,decided_at=? WHERE id=?').bind(map[b.action], Date.now(), id).run();
    if (u.meta.changes === 0) return json({ error: 'Review not found' }, 404);
    await audit(env, request, 'review.moderate', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
  }
  const rows = (await env.DB.prepare('SELECT r.id,r.name,r.rating,r.body,r.status,r.created_at,r.updated_at,r.decided_at,c.email FROM reviews r JOIN customers c ON c.id=r.customer_id ORDER BY (r.status=\'pending\') DESC, r.updated_at DESC LIMIT 500').all()).results;
  const counts = { pending: 0, approved: 0, rejected: 0, removed: 0 };
  rows.forEach((r) => { counts[r.status] = (counts[r.status] || 0) + 1; });
  return json({ reviews: rows, counts });
}
const CONTENT_KEYS = { free_prompt: 700 };
async function contentPublic({ env }) {
  const out = {};
  try { for (const r of (await env.DB.prepare('SELECT key,value FROM site_content').all()).results) if (CONTENT_KEYS[r.key]) out[r.key] = r.value; } catch { /* table not created yet */ }
  return json(out);
}
async function adminContent({ request, env }) {
  if (request.method === 'POST') {
    const b = await readJSON(request, 3000);
    const key = String(b.key || ''), val = clean(b.value, 700);
    if (!CONTENT_KEYS[key]) return json({ error: 'Unknown content item' }, 400);
    if (!val) await env.DB.prepare('DELETE FROM site_content WHERE key=?').bind(key).run();
    else await env.DB.prepare('INSERT INTO site_content(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind(key, val, Date.now()).run();
    await audit(env, request, 'content.save', typeof b !== 'undefined' && b ? String(b.id || b.key || b.code || b.platform || b.action || '') : '', '');
  return json({ ok: true });
  }
  const out = {};
  for (const r of (await env.DB.prepare('SELECT key,value FROM site_content').all()).results) if (CONTENT_KEYS[r.key]) out[r.key] = r.value;
  return json({ content: out, keys: Object.keys(CONTENT_KEYS) });
}

// ---------- Products: the database is the source of truth; the built-in list above is the safety fallback ----------
async function productOf(env, id) {
  if (typeof id !== 'string' || !id || id.length > 120) return null;
  try {
    const r = await env.DB.prepare('SELECT title,price_usd,kind,status FROM products WHERE id=?').bind(id).first();
    if (r) return r.status === 'deleted' ? null : { t: r.title, p: r.price_usd, kind: r.kind, status: r.status };
  } catch { /* products table not created yet */ }
  const c = CATALOG[id];
  return c ? { t: c.t, p: c.p, kind: kindOf(id), status: 'published' } : null;
}
async function titlesFor(env, ids) {
  const out = new Map(), uniq = [...new Set(ids)];
  for (let i = 0; i < uniq.length; i += 80) {
    const chunk = uniq.slice(i, i + 80);
    try { for (const r of (await env.DB.prepare('SELECT id,title FROM products WHERE id IN (' + chunk.map(() => '?').join(',') + ')').bind(...chunk).all()).results) out.set(r.id, r.title); } catch { /* products table not created yet */ }
  }
  const map = new Map();
  uniq.forEach((id) => map.set(id, { t: out.get(id) || CATALOG[id]?.t || id, kind: kindOf(id) }));
  return map;
}
// everything that can be sold or managed: database rows plus built-in products that have no row yet (deleted ones excluded)
async function allProducts(env) {
  const list = [], seen = new Set();
  try { for (const r of (await env.DB.prepare("SELECT id,title,price_usd,kind,status FROM products WHERE status<>'deleted'").all()).results) { list.push({ id: r.id, title: r.title, usd: r.price_usd, status: r.status }); seen.add(r.id); } } catch { /* none yet */ }
  try { for (const r of (await env.DB.prepare("SELECT id FROM products WHERE status='deleted'").all()).results) seen.add(r.id); } catch { /* none yet */ }
  for (const [id, p] of Object.entries(CATALOG)) if (!seen.has(id)) list.push({ id, title: p.t, usd: p.p, status: 'published' });
  return list;
}
async function audit(env, request, action, target, detail) {
  try {
    await env.DB.prepare('INSERT INTO admin_audit(at,action,target,detail,ip_hash) VALUES(?,?,?,?,?)').bind(Date.now(), String(action).slice(0, 60), String(target || '').slice(0, 120), String(detail || '').slice(0, 300), (await ipHash(request, env)).slice(0, 12)).run();
    await env.DB.prepare('DELETE FROM admin_audit WHERE id < (SELECT MAX(id) FROM admin_audit) - 5000').run();
  } catch { /* audit table not created yet */ }
}
const slugify = (x) => String(x).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const PRODUCT_STATUS = ['published', 'hidden', 'archived'];
const okPath = (p) => (/^\/?[A-Za-z0-9._\/-]{1,120}$/.test(p) && !p.includes('..')) || /^\/api\/(img\?id|media\?key)=[A-Za-z0-9._\/-]{3,120}$/.test(p);
async function soldCount(env, id) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE status IN ('paid','pending') AND instr(items, ?) > 0").bind('"' + id + '"').first();
  return r ? r.n : 0;
}
async function catalogPublic({ env }) {
  let rows = [];
  try { rows = (await env.DB.prepare("SELECT id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source FROM products WHERE source NOT IN ('library','library-tier') ORDER BY rowid").all()).results; } catch { /* table not created yet */ }
  const products = rows.filter((r) => r.status === 'published').map((r) => ({ id: r.id, slug: r.slug, t: r.title, d: r.description, p: r.price_usd, k: r.kind, h: r.hub, n: r.niche, img: r.image, alt: r.alt, v: r.video, poster: r.poster, sort: r.sort, src: r.source }));
  const hidden = rows.filter((r) => r.status !== 'published').map((r) => r.id);
  let nomarket = [];
  try { nomarket = (await env.DB.prepare('SELECT product_id FROM market_hidden').all()).results.map((r) => r.product_id); } catch { /* table not created yet */ }
  const covers = {};
  try { for (const r of (await env.DB.prepare("SELECT id,updated_at FROM site_images WHERE id LIKE 'media-cover-%'").all()).results) covers[r.id.slice(12)] = '/api/img?id=' + r.id + '&v=' + r.updated_at; } catch { /* no covers yet */ }
  return json({ products, hidden, nomarket, covers }, 200, { 'cache-control': 'public, max-age=30' });
}
function productFields(b, existing) {
  const out = {};
  if (!existing || 'title' in b) { const t = clean(b.title, 80); if (!/^[\p{L}\p{N} ()&'.,:!?+\/-]{3,80}$/u.test(t)) return { error: 'Title: 3 to 80 letters, numbers or simple punctuation.' }; out.title = t; }
  if (!existing || 'description' in b) { out.description = clean(b.description, 300); }
  if (!existing || 'price' in b) { const p = Math.round(Number(b.price) * 100) / 100; if (!isFinite(p) || p < 0.5 || p > 500) return { error: 'Price must be between $0.50 and $500.' }; out.price_usd = p; }
  if (!existing || 'hub' in b) { const h = HUBBYID.get(String(b.hub)); if (!h) return { error: 'Choose a category from the list.' }; out.hub = h.id; out.niche = h.title; out.hubKind = h.k; }
  for (const k of ['image', 'poster', 'video']) if (k in b) { const v = clean(b[k], 160); if (v && !okPath(v)) return { error: 'The ' + k + ' address looks wrong.' }; out[k] = v; }
  if ('alt' in b) out.alt = clean(b.alt, 160);
  if ('sort' in b) { const n = Math.round(Number(b.sort)); out.sort = isFinite(n) ? Math.max(0, Math.min(9999, n)) : 0; }
  return { out };
}
async function adminProducts({ request, env }, url) {
  if (request.method === 'GET') {
    const q = (url.searchParams.get('q') || '').toLowerCase().trim(), st = url.searchParams.get('status') || '', kd = url.searchParams.get('kind') || '', hb = url.searchParams.get('hub') || '';
    let rows = [];
    try { rows = (await env.DB.prepare("SELECT id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,updated_at FROM products WHERE status<>'deleted' AND source NOT IN ('library','library-tier')").all()).results; } catch { /* none yet */ }
    const have = new Set(rows.map((r) => r.id));
    let deleted = new Set();
    try { deleted = new Set((await env.DB.prepare("SELECT id FROM products WHERE status='deleted'").all()).results.map((r) => r.id)); } catch { /* none yet */ }
    const notImported = SEED.filter((p) => !have.has(p.id) && !deleted.has(p.id)).length;
    const sales = new Map();
    try { for (const o of (await env.DB.prepare("SELECT items FROM orders WHERE status='paid'").all()).results) for (const id of JSON.parse(o.items)) sales.set(id, (sales.get(id) || 0) + 1); } catch { /* none yet */ }
    let nm = new Set();
    try { nm = new Set((await env.DB.prepare('SELECT product_id FROM market_hidden').all()).results.map((r) => r.product_id)); } catch { /* none yet */ }
    let list = rows.map((r) => ({ ...r, sold: sales.get(r.id) || 0, market: !nm.has(r.id) }));
    const counts = { published: 0, hidden: 0, archived: 0 };
    list.forEach((r) => { counts[r.status] = (counts[r.status] || 0) + 1; });
    if (st) list = list.filter((r) => r.status === st);
    if (kd) list = list.filter((r) => r.kind === kd);
    if (hb) list = list.filter((r) => r.hub === hb);
    if (q) list = list.filter((r) => (r.title + ' ' + r.id + ' ' + r.niche).toLowerCase().includes(q));
    list.sort((a, b) => (a.hub < b.hub ? -1 : a.hub > b.hub ? 1 : a.sort - b.sort || (a.title < b.title ? -1 : 1)));
    return json({ products: list.slice(0, 400), total: list.length, counts, notImported, hubs: HUBS });
  }
  const b = await readJSON(request, 6000);
  const action = String(b.action || '');
  if (action === 'import') {
    let n = 0;
    const have = new Set(), tomb = new Set();
    try { for (const r of (await env.DB.prepare('SELECT id,slug FROM products').all()).results) have.add(r.id); } catch { return json({ error: 'The products table is missing. Run schema-stage-b1.sql first.' }, 500); }
    const now = Date.now();
    for (const p of SEED) {
      if (have.has(p.id)) continue;
      await env.DB.prepare("INSERT OR IGNORE INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,'published',?,?,?,?,0,'seed',?,?)").bind(p.id, p.slug, p.t, p.d, p.p, p.k, p.h, p.n, p.img || '', p.alt || '', p.v || '', p.poster || '', now, now).run();
      n++;
    }
    await audit(env, request, 'product.import', '', n + ' products imported');
    return json({ ok: true, imported: n });
  }
  if (action === 'create') {
    const f = productFields(b, null);
    if (f.error) return json({ error: f.error }, 400);
    const kind = b.kind === 'vid' ? 'vid' : b.kind === 'pic' ? 'pic' : null;
    if (!kind) return json({ error: 'Choose picture prompt or video prompt.' }, 400);
    if (f.out.hubKind !== kind) return json({ error: 'That category is for ' + (f.out.hubKind === 'vid' ? 'video' : 'picture') + ' prompts.' }, 400);
    const status = PRODUCT_STATUS.includes(b.status) ? b.status : 'hidden';
    const base = slugify(f.out.title).slice(0, 40) || 'product', cents = Math.round(f.out.price_usd * 100);
    let id = base + '-' + kind + '-' + cents, slug = slugify(f.out.title), n = 2;
    const taken = async (x) => CATALOG[x] || (await env.DB.prepare('SELECT 1 AS x FROM products WHERE id=?').bind(x).first());
    while (await taken(id)) id = base + '-' + n++ + '-' + kind + '-' + cents;
    n = 2; const slugBase = slug;
    const slugTaken = async (x) => SEED.some((p) => p.slug === x) || (await env.DB.prepare('SELECT 1 AS x FROM products WHERE slug=?').bind(x).first());
    while (await slugTaken(slug)) slug = slugBase + '-' + n++;
    const now = Date.now();
    await env.DB.prepare("INSERT INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,'admin',?,?)").bind(id, slug, f.out.title, f.out.description || '', f.out.price_usd, kind, f.out.hub, f.out.niche, status, f.out.image || '', f.out.alt || f.out.title, f.out.video || '', f.out.poster || '', f.out.sort || 0, now, now).run();
    if (b.market === false) { try { await env.DB.prepare('INSERT OR IGNORE INTO market_hidden(product_id) VALUES(?)').bind(id).run(); } catch { /* table not created yet */ } }
    await audit(env, request, 'product.create', id, f.out.title + ' · $' + f.out.price_usd + ' · ' + status);
    return json({ ok: true, id, slug });
  }
  const id = String(b.id || '');
  const row = await env.DB.prepare('SELECT * FROM products WHERE id=?').bind(id).first();
  if (!row || row.status === 'deleted') return json({ error: 'Product not found. If it came from the original list, press "Import current products" first.' }, 404);
  if (action === 'update') {
    const f = productFields(b, row);
    if (f.error) return json({ error: f.error }, 400);
    if (f.out.hubKind && f.out.hubKind !== row.kind) return json({ error: 'That category is for ' + (f.out.hubKind === 'vid' ? 'video' : 'picture') + ' prompts.' }, 400);
    const o = f.out, cols = [], vals = [];
    for (const [col, val] of [['title', o.title], ['description', o.description], ['price_usd', o.price_usd], ['hub', o.hub], ['niche', o.niche], ['image', o.image], ['alt', o.alt], ['video', o.video], ['poster', o.poster], ['sort', o.sort]]) if (val !== undefined) { cols.push(col + '=?'); vals.push(val); }
    if ('market' in b) {
      try {
        if (b.market === false) await env.DB.prepare('INSERT OR IGNORE INTO market_hidden(product_id) VALUES(?)').bind(id).run();
        else await env.DB.prepare('DELETE FROM market_hidden WHERE product_id=?').bind(id).run();
        await audit(env, request, 'product.market', id, b.market === false ? 'removed from the Marketplace' : 'shown in the Marketplace');
      } catch { return json({ error: 'The Marketplace switch needs schema-stage-b3.sql to be run first.' }, 500); }
    }
    if (!cols.length) return json({ ok: true });
    cols.push('updated_at=?'); vals.push(Date.now());
    await env.DB.prepare('UPDATE products SET ' + cols.join(',') + ' WHERE id=?').bind(...vals, id).run();
    const changes = [];
    if (o.price_usd !== undefined && o.price_usd !== row.price_usd) changes.push('price $' + row.price_usd + ' to $' + o.price_usd);
    if (o.title !== undefined && o.title !== row.title) changes.push('title');
    if (o.hub !== undefined && o.hub !== row.hub) changes.push('category');
    await audit(env, request, 'product.update', id, changes.join(', ') || 'details');
    return json({ ok: true });
  }
  if (action === 'status') {
    if (!PRODUCT_STATUS.includes(b.status)) return json({ error: 'Unknown status' }, 400);
    await env.DB.prepare('UPDATE products SET status=?,updated_at=? WHERE id=?').bind(b.status, Date.now(), id).run();
    await audit(env, request, 'product.' + b.status, id, row.status + ' to ' + b.status);
    return json({ ok: true });
  }
  if (action === 'delete') {
    const sold = await soldCount(env, id);
    if (sold > 0) return json({ error: 'This product has been bought ' + sold + ' time' + (sold === 1 ? '' : 's') + ', so it cannot be deleted. Archive it instead: previous buyers keep their Vault access and purchase history.', sold }, 409);
    await env.DB.prepare('DELETE FROM prompts WHERE product_id=?').bind(id).run();
    await env.DB.prepare('DELETE FROM prompt_variants WHERE product_id=?').bind(id).run();
    try { await env.DB.prepare('DELETE FROM market_hidden WHERE product_id=?').bind(id).run(); } catch { /* none yet */ }
    if (row.source === 'seed' || CATALOG[id]) await env.DB.prepare("UPDATE products SET status='deleted',updated_at=? WHERE id=?").bind(Date.now(), id).run();
    else await env.DB.prepare('DELETE FROM products WHERE id=?').bind(id).run();
    await audit(env, request, 'product.delete', id, row.title);
    return json({ ok: true });
  }
  return json({ error: 'Unknown action' }, 400);
}
async function adminProductInfo({ env }, url) {
  const id = url.searchParams.get('id') || '';
  const row = await env.DB.prepare("SELECT id,slug,title,description,price_usd,kind,hub,niche,status FROM products WHERE id=? AND status<>'deleted'").bind(id).first();
  if (!row) return json({ error: 'Product not found' }, 404);
  const pr = await env.DB.prepare('SELECT content FROM prompts WHERE product_id=?').bind(id).first();
  const vars = (await env.DB.prepare('SELECT platform,label,content FROM prompt_variants WHERE product_id=?').bind(id).all()).results;
  return json({ ...row, link: 'https://ibjstudio.com/p/' + row.slug, prompt: pr ? pr.content : '', versions: vars });
}
async function adminAudit({ env }, url) {
  const q = (url.searchParams.get('q') || '').toLowerCase().trim();
  let rows = [];
  try { rows = (await env.DB.prepare('SELECT at,action,target,detail,ip_hash FROM admin_audit ORDER BY id DESC LIMIT 400').all()).results; } catch { /* table not created yet */ }
  if (q) rows = rows.filter((r) => (r.action + ' ' + r.target + ' ' + r.detail).toLowerCase().includes(q));
  return json({ entries: rows.slice(0, 300) });
}


// ---------- Library: novels, stories and creator packs you add yourself from Admin ----------
// Each item is a normal product (kind 'book', source 'library') plus a row in `books`, so checkout, payment, the
// Vault reader and the PDF download work exactly like the existing novel. Buyers keep access to anything they paid for.
const LIB_TYPES = {
  novel: { label: 'Novel', hubs: [['n-novels-dark-fantasy-romance', 'Dark fantasy romance (18+)'], ['n-novels-fantasy-adventure', 'Fantasy adventure'], ['n-novels-folktale-novellas', 'Folktale novellas']] },
  story: { label: 'Story', hubs: [['n-vault-anime', 'Anime'], ['n-vault-cartoon', 'Cartoon'], ['n-vault-african-tales', 'African tales'], ['n-vault-african-tales-hausa', 'African tales: Hausa'], ['n-vault-african-tales-yoruba', 'African tales: Yoruba'], ['n-vault-african-tales-igbo', 'African tales: Igbo'], ['n-vault-african-tales-fulani', 'African tales: Fulani'], ['n-vault-romance', 'Romance'], ['n-vault-drama', 'Drama'], ['n-vault-horror', 'Horror'], ['n-vault-naija-pidgin', 'Naija Pidgin'], ['n-vault-comedy', 'Comedy'], ['n-vault-fantasy', 'Fantasy'], ['n-vault-mystery', 'Mystery'], ['n-vault-adventure', 'Adventure'], ['n-vault-kids-and-faith', 'Kids and Faith'], ['n-vault-business-stories', 'Business stories']] },
  pack: { label: 'Creator pack', hubs: [['n-creators-faceless-channels', 'Faceless channels'], ['n-creators-faith-and-reminders', 'Faith and reminders'], ['n-creators-kids-content', 'Kids content'], ['n-creators-african-history-and-culture', 'African history and culture'], ['n-creators-business-and-money-tips', 'Business and money tips'], ['n-creators-motivation', 'Motivation'], ['n-creators-ai-and-tech-tips', 'AI and tech tips'], ['n-creators-food-and-recipes', 'Food and recipes'], ['n-creators-beauty-and-skincare', 'Beauty and skincare'], ['n-creators-fitness-and-wellness', 'Fitness and wellness'], ['n-creators-storytime-and-folktales', 'Storytime and folktales'], ['n-creators-fashion-and-style', 'Fashion and style']] },
};
const LEGACY_BOOKS = Object.keys(CATALOG).filter((id) => isBook(id));
// One item (a novel, a story or a creator pack) can be sold in several ways. Each way is its own product, so
// checkout, the Vault and downloads work as before. library_tiers links the extra ways to the item.
const LIB_TIERS = {
  novel: [{ k: 'novel', label: 'Digital novel', main: true, price: 4.99, about: 'Read it online in your Vault.' }],
  story: [
    { k: 'story', label: 'Story only', main: true, price: 4.99, about: 'The complete written story.' },
    { k: 'prompts', label: 'Story with prompts', price: 9.99, about: 'The story plus starter prompts and a character sheet.' },
    { k: 'scenes', label: 'Scene by scene', price: 19.99, about: 'Every scene with its own picture and video prompt.' },
  ],
  pack: [
    { k: 'topic', label: 'Topic only', main: true, price: 3.99, about: 'A fresh trending topic with angle and title ideas.' },
    { k: 'topic_prompts', label: 'Topic with prompts', price: 6.99, about: 'The topic plus a hook, script outline, and picture and video prompts.' },
  ],
};
async function tierMapFor(env) {
  const out = {};
  try {
    const rows = (await env.DB.prepare("SELECT t.parent_id,t.tier,t.product_id,t.label,t.on_sale,t.sort,p.price_usd,p.status,LENGTH(b.body) AS chars,(b.pdf_b64 IS NOT NULL AND b.pdf_b64<>'') AS pdf FROM library_tiers t JOIN products p ON p.id=t.product_id LEFT JOIN books b ON b.product_id=t.product_id WHERE p.status<>'deleted' ORDER BY t.sort").all()).results;
    for (const r of rows) (out[r.parent_id] = out[r.parent_id] || []).push(r);
  } catch { /* table not created yet */ }
  return out;
}
async function libraryPublic({ env }) {
  let rows = [];
  try { rows = (await env.DB.prepare("SELECT p.id,p.title,p.description,p.price_usd,p.hub,p.niche,p.sort,p.updated_at,b.author,b.cover FROM products p LEFT JOIN books b ON b.product_id=p.id WHERE p.source='library' AND p.status='published' ORDER BY p.sort DESC,p.updated_at DESC LIMIT 400").all()).results; } catch { rows = []; }
  const tm = await tierMapFor(env);
  const items = rows.map((r) => {
    const defs = LIB_TIERS[r.niche] || LIB_TIERS.novel;
    let tiers = (tm[r.id] || []).filter((t) => t.status === 'published').map((t) => ({ k: t.tier, label: t.label, id: t.product_id, p: t.price_usd }));
    if (!tiers.length) tiers = [{ k: defs[0].k, label: defs[0].label, id: r.id, p: r.price_usd }];
    return { id: r.id, t: r.title, d: r.description || '', p: r.price_usd, from: Math.min(...tiers.map((t) => t.p)), h: r.hub, type: r.niche, by: r.author || '', tiers, img: r.cover ? r.cover + (r.cover.startsWith('/api/img') ? (r.cover.includes('?') ? '&' : '?') + 'v=' + r.updated_at : '') : '' };
  });
  return json({ items }, 200, { 'cache-control': 'public, max-age=30' });
}
async function paidCount(env, id) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE status='paid' AND instr(items, ?) > 0").bind('"' + id + '"').first();
  return r ? r.n : 0;
}
async function saveTiers(env, P, wanted, now) {
  const all = LIB_TIERS[P.type] || [];
  const defs = all.filter((d) => !d.main);
  if (!defs.length) return null;
  const have = {};
  try { for (const r of (await env.DB.prepare('SELECT tier,product_id,on_sale FROM library_tiers WHERE parent_id=?').bind(P.id).all()).results) have[r.tier] = r; }
  catch { return defs.some((d) => wanted && wanted[d.k] && wanted[d.k].enabled) ? 'Run schema-library-tiers.sql in your database first (Cloudflare, D1, Console, paste it and press Execute), then save again.' : null; }
  const mainDef = all.find((d) => d.main);
  await env.DB.prepare('INSERT OR IGNORE INTO library_tiers(parent_id,tier,product_id,label,on_sale,sort) VALUES(?,?,?,?,1,0)').bind(P.id, mainDef.k, P.id, mainDef.label).run();
  let sort = 0;
  for (const d of defs) {
    sort++;
    const w = wanted && wanted[d.k], cur = have[d.k];
    const title = P.title + ': ' + d.label;
    if (w && w.enabled) {
      const cents = Math.round(Number(w.price) * 100);
      if (!Number.isInteger(cents) || cents < 100 || cents > 99900) return d.label + ': the price must be between $1.00 and $999.00.';
      const text = typeof w.text === 'string' && w.text.trim() ? w.text.slice(0, 900000) : null;
      const status = P.status === 'published' ? 'published' : 'hidden';
      if (cur) {
        const prev = await env.DB.prepare("SELECT body,(pdf_b64 IS NOT NULL AND pdf_b64<>'') AS pdf FROM books WHERE product_id=?").bind(cur.product_id).first();
        const body = text !== null ? text : (prev ? prev.body || '' : '');
        if (status === 'published' && !body.trim() && !(prev && prev.pdf)) return d.label + ': add the text or a file buyers receive, or turn this option off.';
        await env.DB.prepare('UPDATE products SET title=?,description=?,price_usd=?,hub=?,niche=?,status=?,updated_at=? WHERE id=?').bind(title, P.description, cents / 100, P.hub, P.type, status, now, cur.product_id).run();
        await env.DB.prepare('UPDATE books SET title=?,author=?,blurb=?,cover=?,body=?,updated_at=? WHERE product_id=?').bind(title, P.author, P.description, P.cover, body, now, cur.product_id).run();
        await env.DB.prepare('UPDATE library_tiers SET on_sale=1,label=?,sort=? WHERE parent_id=? AND tier=?').bind(d.label, sort, P.id, d.k).run();
      } else {
        const body = text || '';
        if (status === 'published' && !body.trim()) return d.label + ': add the text buyers receive, or turn this option off.';
        const base = slugify(P.title).slice(0, 34) || 'item';
        let pid = '';
        for (let i = 0; i < 5 && !pid; i++) { const c = base + '-' + d.k.replace(/_/g, '-') + '-' + rand(2) + '-book-' + cents; if (!(await env.DB.prepare('SELECT 1 AS x FROM products WHERE id=? OR slug=?').bind(c, c).first())) pid = c; }
        if (!pid) return 'Could not create "' + d.label + '". Please try again.';
        await env.DB.prepare("INSERT INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,?,?,'book',?,?,?,'','','','',0,'library-tier',?,?)").bind(pid, pid, title, P.description, cents / 100, P.hub, P.type, status, now, now).run();
        await env.DB.prepare('INSERT INTO books(product_id,title,author,blurb,cover,body,pdf_b64,updated_at) VALUES(?,?,?,?,?,?,NULL,?)').bind(pid, title, P.author, P.description, P.cover, body, now).run();
        await env.DB.prepare('INSERT INTO library_tiers(parent_id,tier,product_id,label,on_sale,sort) VALUES(?,?,?,?,1,?)').bind(P.id, d.k, pid, d.label, sort).run();
      }
    } else if (w && !w.enabled && cur) {
      const n = await paidCount(env, cur.product_id);
      if (n > 0) { await env.DB.prepare("UPDATE products SET status='hidden',updated_at=? WHERE id=?").bind(now, cur.product_id).run(); await env.DB.prepare('UPDATE library_tiers SET on_sale=0 WHERE parent_id=? AND tier=?').bind(P.id, d.k).run(); }
      else { await env.DB.prepare("UPDATE products SET status='deleted',updated_at=? WHERE id=?").bind(now, cur.product_id).run(); await env.DB.prepare('DELETE FROM books WHERE product_id=?').bind(cur.product_id).run(); await env.DB.prepare('DELETE FROM library_tiers WHERE parent_id=? AND tier=?').bind(P.id, d.k).run(); }
    } else if (cur) {
      const st = P.status === 'published' && cur.on_sale ? 'published' : 'hidden';
      await env.DB.prepare('UPDATE products SET title=?,description=?,hub=?,niche=?,status=?,updated_at=? WHERE id=?').bind(title, P.description, P.hub, P.type, st, now, cur.product_id).run();
      await env.DB.prepare('UPDATE books SET title=?,author=?,blurb=?,cover=?,updated_at=? WHERE product_id=?').bind(title, P.author, P.description, P.cover, now, cur.product_id).run();
    }
  }
  return null;
}
async function adminLibrary(ctx) {
  const { request, env } = ctx;
  const types = Object.fromEntries(Object.entries(LIB_TYPES).map(([k, v]) => [k, { label: v.label, hubs: v.hubs, tiers: (LIB_TIERS[k] || []).map((d) => ({ k: d.k, label: d.label, main: !!d.main, price: d.price, about: d.about })) }]));
  if (request.method === 'GET') {
    const rows = (await env.DB.prepare("SELECT p.id,p.title,p.description,p.price_usd,p.hub,p.niche,p.status,p.updated_at,b.author,b.cover,LENGTH(b.body) AS chars,(b.pdf_b64 IS NOT NULL AND b.pdf_b64<>'') AS pdf FROM products p LEFT JOIN books b ON b.product_id=p.id WHERE p.source='library' AND p.status<>'deleted' ORDER BY p.updated_at DESC").all()).results;
    const tm = await tierMapFor(env);
    const items = [];
    for (const r of rows) {
      const tiers = [];
      for (const t of (tm[r.id] || [])) if (t.product_id !== r.id) tiers.push({ k: t.tier, id: t.product_id, label: t.label, price: t.price_usd, onSale: !!t.on_sale, chars: t.chars || 0, pdf: !!t.pdf, status: t.status, sold: await paidCount(env, t.product_id) });
      items.push({ id: r.id, title: r.title, description: r.description, price: r.price_usd, hub: r.hub, type: r.niche, status: r.status, author: r.author || '', cover: r.cover || '', chars: r.chars || 0, pdf: !!r.pdf, sold: await paidCount(env, r.id), updatedAt: r.updated_at, tiers });
    }
    const legacy = [];
    for (const id of LEGACY_BOOKS) {
      const r = await env.DB.prepare('SELECT status FROM products WHERE id=?').bind(id).first();
      if (r && r.status === 'deleted') continue;
      legacy.push({ id, title: CATALOG[id].t, price: CATALOG[id].p, status: r ? r.status : 'published', sold: await paidCount(env, id) });
    }
    return json({ types, items, legacy });
  }
  const b = await readJSON(request, 2800000);
  if (!b) return json({ error: 'Bad request' }, 400);
  const now = Date.now();
  const act = String(b.action || '');

  if (act === 'save') {
    const type = LIB_TYPES[b.type] ? String(b.type) : '';
    if (!type) return json({ error: 'Choose what you are adding: a novel, a story or a creator pack.' }, 400);
    const hub = LIB_TYPES[type].hubs.find((h) => h[0] === b.hub);
    if (!hub) return json({ error: 'Choose a category from the list.' }, 400);
    const title = clean(b.title, 120);
    if (title.length < 3) return json({ error: 'Add a title (at least 3 letters).' }, 400);
    const description = clean(b.description, 3000);
    const cents = Math.round(Number(b.price) * 100);
    if (!Number.isInteger(cents) || cents < 100 || cents > 99900) return json({ error: 'Price must be between $1.00 and $999.00.' }, 400);
    const status = b.status === 'hidden' ? 'hidden' : 'published';
    const author = clean(b.author, 120);
    const text = typeof b.text === 'string' ? b.text.slice(0, 900000) : null;
    let pdf = null;
    if (typeof b.pdf_b64 === 'string' && b.pdf_b64) {
      if (b.pdf_b64.length > 1400000 || !/^[A-Za-z0-9+/=]+$/.test(b.pdf_b64)) return json({ error: 'That PDF is too large (about 1 MB at most) or not valid. Use the text instead, or a smaller PDF.' }, 400);
      if (!fileKind(b.pdf_b64)) return json({ error: 'Choose a PDF or Word file.' }, 400);
      pdf = b.pdf_b64;
    }
    let id = clean(b.id, 120), existing = null;
    if (id) {
      existing = await env.DB.prepare("SELECT id FROM products WHERE id=? AND source='library'").bind(id).first();
      if (!existing) return json({ error: 'Item not found.' }, 404);
    } else {
      const base = (slugify(title).slice(0, 44) || 'item');
      for (let i = 0; i < 5 && !id; i++) { const c = base + '-' + rand(2) + '-book-' + cents; if (!(await env.DB.prepare('SELECT 1 AS x FROM products WHERE id=? OR slug=?').bind(c, c).first())) id = c; }
      if (!id) return json({ error: 'Could not create the item. Please try again.' }, 500);
    }
    const prev = await env.DB.prepare('SELECT body,pdf_b64,cover FROM books WHERE product_id=?').bind(id).first();
    const bodyFinal = text !== null ? text : (prev ? prev.body || '' : '');
    const pdfFinal = pdf || (prev ? prev.pdf_b64 : null);
    if (status === 'published' && !bodyFinal.trim() && !pdfFinal) return json({ error: 'Add the text or a PDF before publishing. This is what buyers receive after they pay.' }, 400);
    if (bodyFinal.length + (pdfFinal || '').length > 1900000) return json({ error: 'The text and file together are too large. Use a smaller file, or upload only the file.' }, 400);
    // check every extra option before anything is saved, so a mistake never leaves a half-saved item (preCheck)
    if (b.tiers && typeof b.tiers === 'object') {
      for (const d of (LIB_TIERS[type] || []).filter((x) => !x.main)) {
        const w = b.tiers[d.k];
        if (!w || !w.enabled) continue;
        const c2 = Math.round(Number(w.price) * 100);
        if (!Number.isInteger(c2) || c2 < 100 || c2 > 99900) return json({ error: d.label + ': the price must be between $1.00 and $999.00.' }, 400);
        if (status === 'published' && !(typeof w.text === 'string' && w.text.trim())) {
          let has = false;
          try { const cur = await env.DB.prepare('SELECT product_id FROM library_tiers WHERE parent_id=? AND tier=?').bind(id, d.k).first(); if (cur) { const bk = await env.DB.prepare('SELECT LENGTH(body) AS n,LENGTH(pdf_b64) AS f FROM books WHERE product_id=?').bind(cur.product_id).first(); has = !!(bk && (bk.n > 0 || bk.f > 0)); } } catch { /* table not created yet */ }
          if (!has) return json({ error: d.label + ': add the text or a file buyers receive, or untick this option.' }, 400);
        }
      }
    }
    let cover = typeof b.cover === 'string' ? clean(b.cover, 300) : (prev ? prev.cover || '' : '');
    if (!cover) { try { const im = await env.DB.prepare('SELECT 1 AS x FROM site_images WHERE id=?').bind('book-' + id).first(); if (im) cover = '/api/img?id=book-' + id; } catch { /* no picture yet */ } }
    const mainDef = (LIB_TIERS[type] || []).find((d) => d.main), mainTitle = (LIB_TIERS[type] || []).length > 1 ? title + ': ' + mainDef.label : title;
    if (existing) {
      await env.DB.prepare('UPDATE products SET title=?,description=?,price_usd=?,hub=?,niche=?,status=?,updated_at=? WHERE id=?').bind(title, description, cents / 100, hub[0], type, status, now, id).run();
    } else {
      await env.DB.prepare("INSERT INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,?,?,'book',?,?,?,'','','','',?,'library',?,?)").bind(id, id, title, description, cents / 100, hub[0], type, status, now, now, now).run();
    }
    await env.DB.prepare('INSERT INTO books(product_id,title,author,blurb,cover,body,pdf_b64,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(product_id) DO UPDATE SET title=excluded.title,author=excluded.author,blurb=excluded.blurb,cover=excluded.cover,body=excluded.body,pdf_b64=excluded.pdf_b64,updated_at=excluded.updated_at').bind(id, mainTitle, author, description, cover, bodyFinal, pdfFinal, now).run();
    const terr = await saveTiers(env, { id, type, title, description, hub: hub[0], status, author, cover }, b.tiers, now);
    if (terr) return json({ error: terr, id, partial: true }, 400);
    await audit(env, request, 'library.save', id, type + ' ' + status).catch(() => {});
    return json({ ok: true, id, created: !existing });
  }

  if (act === 'file') {
    const id = clean(b.id, 120), tier = clean(b.tier, 40), f = typeof b.file_b64 === 'string' ? b.file_b64 : '';
    if (f.length > 1400000 || !/^[A-Za-z0-9+/=]+$/.test(f) || !fileKind(f)) return json({ error: 'Choose a PDF or Word file of about 1 MB at most.' }, 400);
    const t = await env.DB.prepare("SELECT t.product_id,LENGTH(b.body) AS n FROM library_tiers t JOIN products p ON p.id=t.parent_id JOIN books b ON b.product_id=t.product_id WHERE t.parent_id=? AND t.tier=? AND p.source='library'").bind(id, tier).first();
    if (!t) return json({ error: 'Option not found. Save the item again.' }, 404);
    if ((t.n || 0) + f.length > 1900000) return json({ error: 'The text and file together are too large. Use a smaller file.' }, 400);
    await env.DB.prepare('UPDATE books SET pdf_b64=?,updated_at=? WHERE product_id=?').bind(f, now, t.product_id).run();
    await audit(env, request, 'library.file', t.product_id, fileKind(f)[0]).catch(() => {});
    return json({ ok: true });
  }

  if (act === 'status' || act === 'delete') {
    const id = clean(b.id, 120);
    const lib = await env.DB.prepare("SELECT id,source FROM products WHERE id=?").bind(id).first();
    const legacy = LEGACY_BOOKS.includes(id);
    if (!(lib && lib.source === 'library') && !legacy) return json({ error: 'Item not found.' }, 404);
    let kids = [];
    try { kids = (await env.DB.prepare('SELECT product_id,on_sale FROM library_tiers WHERE parent_id=? AND product_id<>?').bind(id, id).all()).results; } catch { /* none */ }
    if (act === 'status') {
      const st = b.status === 'hidden' ? 'hidden' : 'published';
      if (lib) await env.DB.prepare('UPDATE products SET status=?,updated_at=? WHERE id=?').bind(st, now, id).run();
      else await env.DB.prepare("INSERT INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,'',?,'book','n-novels-dark-fantasy-romance','novel',?,'','','','',0,'admin',?,?)").bind(id, id, CATALOG[id].t, CATALOG[id].p, st, now, now).run();
      for (const k of kids) await env.DB.prepare('UPDATE products SET status=?,updated_at=? WHERE id=?').bind(st === 'published' && k.on_sale ? 'published' : 'hidden', now, k.product_id).run();
      await audit(env, request, 'library.status', id, st).catch(() => {});
      return json({ ok: true });
    }
    let n = await paidCount(env, id);
    for (const k of kids) n += await paidCount(env, k.product_id);
    if (n > 0) return json({ error: n + ' customer' + (n === 1 ? ' has' : 's have') + ' already bought this, so it cannot be deleted. Hide it from sale instead; they keep their access.' }, 409);
    if (lib) await env.DB.prepare("UPDATE products SET status='deleted',updated_at=? WHERE id=?").bind(now, id).run();
    else await env.DB.prepare("INSERT INTO products(id,slug,title,description,price_usd,kind,hub,niche,status,image,alt,video,poster,sort,source,created_at,updated_at) VALUES(?,?,?,'',?,'book','n-novels-dark-fantasy-romance','novel','deleted','','','','',0,'admin',?,?)").bind(id, id, CATALOG[id].t, CATALOG[id].p, now, now).run();
    for (const k of kids) { await env.DB.prepare("UPDATE products SET status='deleted',updated_at=? WHERE id=?").bind(now, k.product_id).run(); await env.DB.prepare('DELETE FROM books WHERE product_id=?').bind(k.product_id).run(); }
    try { await env.DB.prepare('DELETE FROM library_tiers WHERE parent_id=?').bind(id).run(); } catch { /* none */ }
    await env.DB.prepare('DELETE FROM books WHERE product_id=?').bind(id).run();
    try { await env.DB.prepare('DELETE FROM site_images WHERE id=?').bind('book-' + id).run(); } catch { /* no picture */ }
    await audit(env, request, 'library.delete', id, '').catch(() => {});
    return json({ ok: true });
  }
  return json({ error: 'Unknown action' }, 400);
}


// ---------- Recent work: the pictures and videos shown on the homepage, managed from Admin ----------
// Until you first change something, the homepage keeps its built-in list. The first save, hide, delete or move copies that
// list into the database (table work_items, created automatically) and from then on the database is the list.
const WORK_DEFAULT = [{"slug": "seated-in-shadow", "kind": "pic", "title": "Seated in Shadow", "desc": "AI image", "img": "img-02.jpg", "video": "", "product": ""}, {"slug": "the-modest-edit", "kind": "pic", "title": "The Modest Edit", "desc": "AI image", "img": "img-03.jpg", "video": "", "product": ""}, {"slug": "satin-hour", "kind": "pic", "title": "Satin Hour", "desc": "AI image", "img": "img-04.jpg", "video": "", "product": ""}, {"slug": "window-light-profile", "kind": "pic", "title": "Window-light profile", "desc": "AI portrait", "img": "img-05.jpg", "video": "", "product": ""}, {"slug": "cream-campaign", "kind": "pic", "title": "Cream Campaign", "desc": "AI image", "img": "img-06.jpg", "video": "", "product": ""}, {"slug": "midnight-elegance", "kind": "pic", "title": "Midnight Elegance", "desc": "AI image", "img": "img-07.jpg", "video": "", "product": ""}, {"slug": "rooftop-sunset", "kind": "pic", "title": "Rooftop Sunset", "desc": "AI anime image", "img": "img-08.jpg", "video": "", "product": ""}, {"slug": "luxury-serum-ad", "kind": "vid", "title": "Luxury Serum Ad", "desc": "AI advertising", "img": "p-advert.jpg", "video": "advert.mp4", "product": "adverts-and-promos-video"}, {"slug": "pure-sound", "kind": "vid", "title": "Pure Sound", "desc": "AI social media ad", "img": "p-social.jpg", "video": "social.mp4", "product": ""}, {"slug": "doomed", "kind": "vid", "title": "DOOMED", "desc": "AI short film", "img": "p-drama.jpg", "video": "drama.mp4", "product": "drama-and-short-film-video"}, {"slug": "studio-reel", "kind": "vid", "title": "Studio reel", "desc": "AI promo", "img": "p-promo.jpg", "video": "promo.mp4", "product": ""}, {"slug": "space-mission", "kind": "vid", "title": "SPACE MISSION", "desc": "AI cinematic video", "img": "p-cinematic.jpg", "video": "cinematic.mp4", "product": "cinematic-scenes-video"}];
const workReady = new WeakSet();
async function workEnsure(env) {
  if (workReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS work_items(slug TEXT PRIMARY KEY,kind TEXT NOT NULL,title TEXT NOT NULL,descr TEXT NOT NULL DEFAULT '',img TEXT NOT NULL DEFAULT '',video TEXT NOT NULL DEFAULT '',poster TEXT NOT NULL DEFAULT '',product TEXT NOT NULL DEFAULT '',sort INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL DEFAULT 'published',updated_at INTEGER NOT NULL)").run();
  workReady.add(env.DB);
}
const workMediaOk = (v) => v === '' || /^[A-Za-z0-9][A-Za-z0-9._-]{2,80}\.(?:jpe?g|png|webp|mp4)$/i.test(v) || /^\/api\/img\?id=[A-Za-z0-9_-]{3,80}$/.test(v) || /^\/api\/media\?key=pub\/[a-f0-9]{12}\.(?:mp4|webm|mov)$/.test(v);
async function workManaged(env) { try { await workEnsure(env); const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM work_items').first(); return r.n > 0; } catch { return false; } }
async function workSeed(env) {
  if (await workManaged(env)) return;
  const now = Date.now(); let i = 0;
  for (const w of WORK_DEFAULT) await env.DB.prepare("INSERT OR IGNORE INTO work_items(slug,kind,title,descr,img,video,poster,product,sort,status,updated_at) VALUES(?,?,?,?,?,?,?,?,?,'published',?)").bind(w.slug, w.kind, w.title, w.desc || '', w.img, w.video || '', w.kind === 'vid' ? w.img : '', w.product || '', (i++) * 10, now).run();
}
const workOut = (r) => ({ slug: r.slug, kind: r.kind, title: r.title, desc: r.descr, img: r.img, video: r.video, poster: r.poster || r.img, product: r.product, status: r.status, sort: r.sort });
async function workPublic({ env }) {
  if (!(await workManaged(env))) return json({ managed: false }, 200, { 'cache-control': 'public, max-age=30' });
  const rows = (await env.DB.prepare("SELECT * FROM work_items WHERE status='published' ORDER BY sort,updated_at").all()).results;
  return json({ managed: true, items: rows.map(workOut) }, 200, { 'cache-control': 'public, max-age=30' });
}
async function adminWork(ctx) {
  const { request, env } = ctx;
  if (request.method === 'GET') {
    const managed = await workManaged(env);
    if (!managed) return json({ managed: false, items: WORK_DEFAULT.map((w, i) => ({ slug: w.slug, kind: w.kind, title: w.title, desc: w.desc || '', img: w.img, video: w.video || '', poster: w.kind === 'vid' ? w.img : '', product: w.product || '', status: 'published', sort: i * 10 })) });
    const rows = (await env.DB.prepare('SELECT * FROM work_items ORDER BY sort,updated_at').all()).results;
    return json({ managed: true, items: rows.map(workOut) });
  }
  const b = await readJSON(request, 40000);
  if (!b) return json({ error: 'Bad request' }, 400);
  const now = Date.now(), act = String(b.action || '');
  await workSeed(env);
  if (act === 'save') {
    const kind = b.kind === 'vid' ? 'vid' : b.kind === 'pic' ? 'pic' : '';
    if (!kind) return json({ error: 'Choose Picture or Video.' }, 400);
    const title = clean(b.title, 80); if (title.length < 3) return json({ error: 'Add a title (at least 3 letters).' }, 400);
    const descr = clean(b.desc, 200), img = clean(b.img, 200), video = kind === 'vid' ? clean(b.video, 200) : '', product = clean(b.product, 120);
    if (!img || !workMediaOk(img)) return json({ error: 'Add a picture for this item.' }, 400);
    if (!workMediaOk(video)) return json({ error: 'That video is not one of your uploaded videos.' }, 400);
    if (product && !/^[a-z0-9-]{3,120}$/.test(product)) return json({ error: 'The product page name can only use lowercase letters, numbers and dashes.' }, 400);
    let slug = clean(b.slug, 120), exists = null;
    if (slug) { exists = await env.DB.prepare('SELECT slug FROM work_items WHERE slug=?').bind(slug).first(); if (!exists) return json({ error: 'Item not found.' }, 404); }
    else {
      const base = slugify(title).slice(0, 50) || 'work';
      for (let i = 0; i < 6 && !slug; i++) { const c = i ? base + '-' + rand(2) : base; if (!(await env.DB.prepare('SELECT 1 AS x FROM work_items WHERE slug=?').bind(c).first())) slug = c; }
      if (!slug) return json({ error: 'Could not create the item. Please try again.' }, 500);
    }
    const poster = kind === 'vid' ? (clean(b.poster, 200) && workMediaOk(clean(b.poster, 200)) ? clean(b.poster, 200) : img) : '';
    if (exists) await env.DB.prepare('UPDATE work_items SET kind=?,title=?,descr=?,img=?,video=?,poster=?,product=?,updated_at=? WHERE slug=?').bind(kind, title, descr, img, video, poster, product, now, slug).run();
    else { const top = await env.DB.prepare('SELECT COALESCE(MIN(sort),0) AS m FROM work_items').first(); await env.DB.prepare("INSERT INTO work_items(slug,kind,title,descr,img,video,poster,product,sort,status,updated_at) VALUES(?,?,?,?,?,?,?,?,?,'published',?)").bind(slug, kind, title, descr, img, video, poster, product, top.m - 10, now).run(); }
    await audit(env, request, 'work.save', slug, kind).catch(() => {});
    return json({ ok: true, slug, created: !exists });
  }
  const slug = clean(b.slug, 120);
  const row = await env.DB.prepare('SELECT slug,sort FROM work_items WHERE slug=?').bind(slug).first();
  if (!row) return json({ error: 'Item not found.' }, 404);
  if (act === 'status') { await env.DB.prepare('UPDATE work_items SET status=?,updated_at=? WHERE slug=?').bind(b.status === 'hidden' ? 'hidden' : 'published', now, slug).run(); return json({ ok: true }); }
  if (act === 'delete') { await env.DB.prepare('DELETE FROM work_items WHERE slug=?').bind(slug).run(); await audit(env, request, 'work.delete', slug, '').catch(() => {}); return json({ ok: true }); }
  if (act === 'move') {
    const all = (await env.DB.prepare('SELECT slug,kind FROM work_items ORDER BY sort,updated_at').all()).results;
    const me = all.find((x) => x.slug === slug), same = all.filter((x) => x.kind === me.kind), at = same.findIndex((x) => x.slug === slug), to = b.dir === 'up' ? at - 1 : at + 1;
    if (to < 0 || to >= same.length) return json({ ok: true });
    const order = all.map((x) => x.slug), a = order.indexOf(slug), c = order.indexOf(same[to].slug);
    [order[a], order[c]] = [order[c], order[a]];
    for (let i = 0; i < order.length; i++) await env.DB.prepare('UPDATE work_items SET sort=? WHERE slug=?').bind(i * 10, order[i]).run();
    return json({ ok: true });
  }
  return json({ error: 'Unknown action' }, 400);
}


// ---------- Item pages for stories, novels and creator packs, served from the API so they work wherever the API works ----------
const ITEM_SITE = 'https://ibjstudio.com';
const escH = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ITEMLABEL = { novel: 'Novel', story: 'Story', pack: 'Creator pack' };
const ITEMABOUT = { story: ['The complete written story.', 'The story plus starter prompts and a character sheet.', 'Every scene with its own picture and video prompt.'], pack: ['A fresh trending topic with angle and title ideas.', 'The topic plus a hook, script outline, and picture and video prompts.'], novel: ['Read it online in your Vault after you pay.'] };
const ITEMCSS = ':root{color-scheme:dark;--bg:#0a0a0a;--panel:#151515;--ink:#f2f0eb;--mute:#a5a199;--gold:#d8bd8a;--line:#262626}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:300 16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}a{color:var(--gold)}h1,h2{font-family:Georgia,serif;font-weight:300;line-height:1.2;margin:0 0 .6rem}h1{font-size:clamp(1.6rem,5.5vw,2.4rem)}h2{font-size:1.35rem;margin-top:2rem}.wrap{width:min(1080px,100% - 2rem);margin-inline:auto}header.top{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;padding:1rem 0;border-bottom:1px solid var(--line)}.brand{letter-spacing:.18em;text-decoration:none;color:var(--ink)}.brand b{color:var(--gold)}header.top nav a{margin-left:1rem;font-size:.85rem;text-decoration:none}.crumbs{font-size:.8rem;color:var(--mute);margin:1.2rem 0}.crumbs a{text-decoration:none}.prod{display:grid;gap:1.6rem;grid-template-columns:1fr}@media(min-width:780px){.prod{grid-template-columns:1.1fr 1fr}}.pic{background:#000;border:1px solid var(--line);aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;overflow:hidden}.pic img{width:100%;height:100%;object-fit:cover}.pic img.logo{width:auto;max-width:60%;object-fit:contain}.kind{margin:0 0 .3rem;font-size:.72rem;letter-spacing:.2em;color:var(--gold);text-transform:uppercase}.price{margin:.4rem 0 1rem;font-size:1.5rem}.price small{font-size:.8rem;color:var(--mute)}.lead{color:var(--ink)}.muted{color:var(--mute)}.note{font-size:.8rem;color:var(--mute)}.row{display:flex;gap:.6rem;flex-wrap:wrap;margin:1rem 0}.btn{display:inline-block;padding:.85rem 1.5rem;background:var(--gold);color:#17130b;border:0;font:500 .85rem inherit;letter-spacing:.1em;text-decoration:none;cursor:pointer}.btn.ghost{background:none;color:var(--gold);border:1px solid var(--gold)}ul,ol{padding-left:1.2rem}li{margin:.3rem 0}.grid{list-style:none;padding:0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}.card{background:var(--panel);border:1px solid var(--line);height:100%}.card a{display:block;text-decoration:none;color:var(--ink)}.card .t{aspect-ratio:4/3;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}.card .t img{width:100%;height:100%;object-fit:cover}.card .t img.logo{width:auto;max-width:55%;object-fit:contain}.card .b{padding:.8rem}.card h3{margin:0 0 .2rem;font:400 1rem Georgia,serif}.card .p{color:var(--gold)}.chips{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0}.chips a{display:inline-block;padding:.35rem .9rem;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-size:.85rem}footer{margin:3rem 0 2rem;padding-top:1.4rem;border-top:1px solid var(--line);font-size:.8rem;color:var(--mute)}footer a{margin-right:1rem}.tiers{display:grid;gap:.7rem;margin:1rem 0}.tier{display:flex;justify-content:space-between;gap:1rem;align-items:center;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);padding:.9rem 1rem}.tier b{font-weight:400}.tier p{margin:.2rem 0 0;font-size:.85rem}.tp{display:flex;gap:.8rem;align-items:center;white-space:nowrap}.tp .amt{font-family:Georgia,serif;font-size:1.2rem}.cv{background:#000;border:1px solid var(--line);aspect-ratio:3/4;max-width:340px;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}.cv img{width:100%;height:100%;object-fit:cover}.cv .ph{padding:1.2rem;font-family:Georgia,serif;font-size:1.2rem;text-align:center;color:#fff}.notice{border:1px solid var(--line);background:var(--panel);padding:.8rem 1rem;font-size:.9rem;margin:1rem 0}.desc{white-space:pre-line}';
const itemwa = (msg) => 'https://api.whatsapp.com/send?phone=2349026915027&text=' + encodeURIComponent(msg);
async function itemLoad(env, id) {
  let p = null;
  try { p = await env.DB.prepare("SELECT p.id,p.title,p.description,p.price_usd,p.hub,p.niche,p.updated_at,b.author,b.cover FROM products p LEFT JOIN books b ON b.product_id=p.id WHERE p.id=? AND p.source='library' AND p.status='published'").bind(id).first(); } catch { return null; }
  if (!p) return null;
  let tiers = [];
  try { tiers = (await env.DB.prepare("SELECT t.tier,t.label,t.product_id,pr.price_usd FROM library_tiers t JOIN products pr ON pr.id=t.product_id WHERE t.parent_id=? AND pr.status='published' ORDER BY t.sort").bind(id).all()).results.map((t) => ({ label: t.label, id: t.product_id, p: t.price_usd })); } catch { tiers = []; }
  if (!tiers.length) tiers = [{ label: p.niche === 'story' ? 'Story only' : p.niche === 'pack' ? 'Topic only' : 'Digital novel', id: p.id, p: p.price_usd }];
  return { p, tiers };
}
function itemPage(d) {
  const { p, tiers } = d, type = ITEMLABEL[p.niche] ? p.niche : 'novel', url = ITEM_SITE + '/api/item/' + p.id;
  const adult = p.hub === 'n-novels-dark-fantasy-romance';
  const cover = p.cover ? (p.cover.startsWith('/') ? ITEM_SITE + p.cover : p.cover) : ITEM_SITE + '/og-image.jpg';
  const desc = (p.description || (ITEMLABEL[type] + ' by IBJSTUDIO.')).replace(/\s+/g, ' ').slice(0, 155);
  const about = ITEMABOUT[type] || [];
  const rows = tiers.map((t, i) => '<div class="tier"><div><b>' + escH(t.label) + '</b><p class="muted">' + escH(about[i] || '') + '</p></div><div class="tp"><span class="amt">$' + Number(t.p).toFixed(2) + '</span><button class="btn" type="button" data-add data-id="' + escH(t.id) + '" data-t="' + escH(p.title + (tiers.length > 1 ? ': ' + t.label : '')) + '" data-p="' + Number(t.p) + '">Add to cart</button></div></div>').join('');
  const from = Math.min(...tiers.map((t) => t.p));
  const film = itemwa('Hello IBJSTUDIO, I would like "' + p.title + '" turned into an AI film.');
  const custom = type === 'pack' ? '<a class="btn ghost" href="' + escH(itemwa('Hello, I have a topic and want a prompt.')) + '" target="_blank" rel="noopener">Your topic, our prompt: Request a prompt (from $9.99)</a>' : '';
  const made = type === 'novel' ? '<a class="btn ghost" href="' + escH(itemwa('Hello, I would like a novel about\u2026')) + '" target="_blank" rel="noopener">Request a story</a>' : '<a class="btn ghost" href="' + escH(itemwa(type === 'pack' ? 'Hello, I want a video made for my channel.' : 'Hello, I have a film idea.')) + '" target="_blank" rel="noopener">Made for you: custom quote</a>';
  const body = '<main class="wrap"><p class="crumbs"><a href="/#' + escH(p.hub) + '">&larr; Back</a></p><div class="prod"><div><div class="cv">' + (p.cover ? '<img src="' + escH(p.cover) + '" alt="Cover of ' + escH(p.title) + '">' : '<div class="ph">' + escH(p.title) + '</div>') + '</div>' + (p.cover ? '<p class="muted">Tap the picture to see it full screen.</p>' : '') + '</div><div>'
    + '<p class="kind">' + escH(ITEMLABEL[type]) + '</p><h1>' + escH(p.title) + '</h1>' + (p.author ? '<p class="muted">by ' + escH(p.author) + '</p>' : '')
    + (adult ? '<p class="notice"><b>18+ only.</b> Mature, dark themes. There is no explicit content.</p>' : '')
    + '<p class="lead desc">' + escH(p.description || '') + '</p>'
    + '<h2>' + (tiers.length > 1 ? 'Choose how you want it' : 'Get it') + '</h2><div class="tiers">' + rows + '</div>'
    + '<p class="muted small">Digital product, nothing is shipped. After you pay it appears in your Vault to read' + (type === 'novel' ? ' and download.' : ' and copy.') + '</p>'
    + '<div class="row"><a class="btn" href="' + escH(film) + '" target="_blank" rel="noopener">Turn it into a film</a><button class="btn ghost" id="share" type="button">SHARE</button></div>'
    + '<div class="row">' + custom + made + '</div></div></div></main>';
  const script = '<script>(function(){var K="ibjcart";document.querySelectorAll("[data-add]").forEach(function(b){b.addEventListener("click",function(){var c=[];try{c=JSON.parse(localStorage.getItem(K)||"[]")}catch(e){}if(!c.some(function(i){return i.id===b.dataset.id}))c.push({id:b.dataset.id,t:b.dataset.t,p:Number(b.dataset.p)});try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}b.textContent="Added \\u2713";b.disabled=true;count()})});function count(){var n=0;try{n=JSON.parse(localStorage.getItem(K)||"[]").length}catch(e){}document.querySelectorAll("a[href=\'/#n-cart\'],a[href=\\"/#n-cart\\"]").forEach(function(a){a.textContent=n?"Cart ("+n+")":"Cart"})}count();var s=document.getElementById("share");if(s)s.addEventListener("click",function(){var u=location.origin+location.pathname;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){})}else{try{navigator.clipboard.writeText(u).then(function(){s.textContent="LINK COPIED"})}catch(e){window.prompt("Copy this link",u)}}})})();</script>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escH(p.title) + ' | IBJSTUDIO</title><meta name="description" content="' + escH(desc) + '"><link rel="canonical" href="' + escH(url) + '"><meta name="robots" content="' + (adult ? 'noindex,nofollow' : 'index,follow,max-image-preview:large') + '"><meta name="theme-color" content="#0a0a0a">'
    + '<meta property="og:type" content="website"><meta property="og:site_name" content="IBJSTUDIO"><meta property="og:title" content="' + escH(p.title) + ' | IBJSTUDIO"><meta property="og:description" content="' + escH(desc) + '"><meta property="og:url" content="' + escH(url) + '"><meta property="og:image" content="' + escH(cover) + '"><meta name="twitter:card" content="summary_large_image">'
    + '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" href="/favicon-192.png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><style>' + ITEMCSS + '</style></head><body><div class="wrap"><header class="top"><a class="brand" href="/"><b>IBJ</b>STUDIO</a><nav><a href="/#n-cart">Cart</a><a href="/#n-vault">My Vault</a></nav></header></div>' + body
    + '<div class="wrap"><footer style="margin:3rem 0 2rem;padding-top:1.2rem;border-top:1px solid var(--line);font-size:.8rem;color:var(--mute)"><a href="/">Home</a> &nbsp; <a href="/p">All products</a><p>&copy; <script>document.write(new Date().getFullYear())</script> IBJSTUDIO. All rights reserved.</p></footer></div>' + script
    + '<style>.cv{aspect-ratio:auto!important;height:auto!important}.cv img{height:auto!important;object-fit:contain!important;cursor:zoom-in}</style><script>(function(){var i=document.querySelector(".cv img");if(!i)return;i.onclick=function(){var o=document.createElement("div"),f=new Image();o.style.cssText="position:fixed;inset:0;z-index:99;background:#000;display:flex;align-items:center;justify-content:center;cursor:zoom-out";f.src=i.src;f.alt=i.alt;f.style.cssText="max-width:100%;max-height:100%";o.appendChild(f);o.onclick=function(){o.remove()};document.body.appendChild(o)}})()</script></body></html>';
}

const ITEM_HEAD = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' };
async function itemPageRoute({ env }, id) {
  if (!/^[a-z0-9-]{3,120}$/.test(id || '')) return null;
  const d = await itemLoad(env, id);
  return d ? new Response(itemPage(d), { status: 200, headers: ITEM_HEAD }) : null;
}

// ---------- Media: watermark, uploaded pictures, and optional R2 storage (videos and original files) ----------
const WM_POS = ['bottom-right', 'bottom-left', 'bottom-center', 'top-right', 'top-left', 'top-center', 'center'];
const WM_DEFAULT = { position: 'bottom-right', size: 22, opacity: 85, margin: 3, text: 'IBJSTUDIO', style: 'tiled' };
const R2_RATES = { storagePerGbMonth: 0.015, classAPerMillion: 4.5, classBPerMillion: 0.36, freeStorageGb: 10, freeClassA: 1000000, freeClassB: 10000000 };
const IMG_SIG = { 'image/jpeg': '/9j/', 'image/png': 'iVBOR', 'image/webp': 'UklGR' };
const b64ok = (data, mime, max) => !!IMG_SIG[mime] && typeof data === 'string' && data.startsWith(IMG_SIG[mime]) && /^[A-Za-z0-9+/=]+$/.test(data) && data.length <= max;
async function getSetting(env, key, def) {
  try { const r = await env.DB.prepare('SELECT value FROM site_content WHERE key=?').bind(key).first(); if (r) return { ...def, ...JSON.parse(r.value) }; } catch { /* not saved yet */ }
  return { ...def };
}
async function setSetting(env, key, obj) {
  await env.DB.prepare('INSERT INTO site_content(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').bind(key, JSON.stringify(obj), Date.now()).run();
}
async function r2Ready(env) { if (!env.R2) return false; const st = await getSetting(env, 'r2_settings', { enabled: false, ackAt: 0 }); return !!st.enabled && st.ackAt > 0; }
function wmClean(sIn) {
  if (!sIn || typeof sIn !== 'object') return { error: 'Missing watermark settings.' };
  if (!WM_POS.includes(sIn.position)) return { error: 'Choose a watermark position from the list.' };
  const num = (v, lo, hi) => { const n = Number(v); return isFinite(n) && n >= lo && n <= hi ? Math.round(n * 10) / 10 : null; };
  const size = num(sIn.size, 8, 50), opacity = num(sIn.opacity, 15, 100), margin = num(sIn.margin, 1, 8);
  if (size === null || opacity === null || margin === null) return { error: 'Size must be 8 to 50, opacity 15 to 100 and margin 1 to 8.' };
  const text = clean(sIn.text, 30) || WM_DEFAULT.text;
  if (!/^[\p{L}\p{N} ._&'-]{1,30}$/u.test(text)) return { error: 'The text watermark can use letters, numbers and simple punctuation.' };
  const style = sIn.style === 'corner' ? 'corner' : 'tiled';
  return { out: { position: sIn.position, size, opacity, margin, text, style } };
}
async function watermarkPublic({ env }) {
  const settings = await getSetting(env, 'watermark_settings', WM_DEFAULT);
  let img = null; try { img = await env.DB.prepare("SELECT updated_at FROM site_images WHERE id='watermark'").first(); } catch { /* none */ }
  return json({ settings, url: img ? '/api/img?id=watermark&v=' + img.updated_at : null }, 200, { 'cache-control': 'public, max-age=60' });
}
async function adminWatermark({ request, env }) {
  const b = await readJSON(request, 1500);
  const c = wmClean(b.settings); if (c.error) return json({ error: c.error }, 400);
  await setSetting(env, 'watermark_settings', c.out);
  await audit(env, request, 'watermark.settings', '', c.out.position + ', size ' + c.out.size + ', opacity ' + c.out.opacity);
  return json({ ok: true, settings: c.out });
}
async function mediaUsage(env) {
  const used = [];
  try { for (const r of (await env.DB.prepare("SELECT title,image,poster,video FROM products WHERE status<>'deleted'").all()).results) used.push({ t: r.title, v: r.image + ' ' + r.poster + ' ' + r.video }); } catch { /* none */ }
  try { for (const r of (await env.DB.prepare('SELECT title,cover FROM books').all()).results) used.push({ t: r.title, v: r.cover || '' }); } catch { /* none */ }
  return used;
}
async function mediaList({ env }) {
  let rows = []; try { rows = (await env.DB.prepare('SELECT id,kind,mime,orig_mode,bytes,label,created_at FROM media ORDER BY created_at DESC LIMIT 300').all()).results; } catch { /* none */ }
  const used = await mediaUsage(env);
  return json({ media: rows.map((m) => ({ ...m, url: m.kind === 'video' ? '/api/media?key=' + m.id : '/api/img?id=' + m.id, usedBy: used.filter((u) => u.v.includes(m.id)).map((u) => u.t) })) });
}
async function mediaUpload({ request, env }) {
  const b = await readJSON(request, 3900000);
  if (!b64ok(b.data_b64, b.mime, 1950000)) return json({ error: 'Please use a JPG, PNG or WebP picture under about 1.4 MB.' }, 400);
  const id = 'media-' + rand(6), ready = await r2Ready(env), now = Date.now();
  await env.DB.prepare('INSERT INTO site_images(id,mime,data_b64,updated_at) VALUES(?,?,?,?)').bind(id, b.mime, b.data_b64, now).run();
  let mode = 'none';
  if (!ready && b.orig && b64ok(b.orig.data_b64, b.orig.mime, 1950000)) { await env.DB.prepare('INSERT INTO site_images(id,mime,data_b64,updated_at) VALUES(?,?,?,?)').bind('orig-' + id.slice(6), b.orig.mime, b.orig.data_b64, now).run(); mode = 'd1'; }
  await env.DB.prepare('INSERT INTO media(id,kind,mime,orig_mode,orig_key,bytes,label,created_at) VALUES(?,?,?,?,?,?,?,?)').bind(id, 'image', b.mime, mode, mode === 'd1' ? 'orig-' + id.slice(6) : '', Math.floor(b.data_b64.length * 0.75), clean(b.label, 80), now).run();
  await audit(env, request, 'media.upload', id, '');
  return json({ ok: true, id, url: '/api/img?id=' + id, original: mode, sendOriginal: ready });
}
async function mediaOriginal({ request, env }, url) {
  const id = url.searchParams.get('id') || '';
  if (!/^media-[a-f0-9]{12}$/.test(id)) return json({ error: 'Not found' }, 404);
  const row = await env.DB.prepare('SELECT orig_mode,orig_key,mime FROM media WHERE id=?').bind(id).first();
  if (!row) return json({ error: 'Not found' }, 404);
  if (request.method === 'PUT') {
    if (!(await r2Ready(env))) return json({ error: 'R2 storage is not switched on.' }, 400);
    const mime = (request.headers.get('content-type') || '').split(';')[0], len = Number(request.headers.get('content-length') || 0);
    if (!IMG_SIG[mime] || !len || len > 25 * 1024 * 1024) return json({ error: 'Send a JPG, PNG or WebP original under 25 MB.' }, 400);
    const key = 'orig/' + id.slice(6) + '.' + (mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg');
    await env.R2.put(key, request.body, { httpMetadata: { contentType: mime } });
    await env.DB.prepare("UPDATE media SET orig_mode='r2',orig_key=?,bytes=? WHERE id=?").bind(key, len, id).run();
    await audit(env, request, 'media.original', id, 'saved in R2');
    return json({ ok: true, original: 'r2' });
  }
  if (row.orig_mode === 'r2' && env.R2) {
    const o = await env.R2.get(row.orig_key); if (!o) return json({ error: 'Not found' }, 404);
    return new Response(o.body, { headers: { 'content-type': row.mime || 'image/jpeg', 'content-disposition': `attachment; filename="${id}-original.${row.orig_key.split('.').pop()}"`, 'cache-control': 'private, no-store' } });
  }
  if (row.orig_mode === 'd1') {
    const r = await env.DB.prepare('SELECT mime,data_b64 FROM site_images WHERE id=?').bind(row.orig_key).first(); if (!r) return json({ error: 'Not found' }, 404);
    const bin = atob(r.data_b64), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Response(bytes, { headers: { 'content-type': r.mime, 'content-disposition': `attachment; filename="${id}-original.${r.mime === 'image/png' ? 'png' : r.mime === 'image/webp' ? 'webp' : 'jpg'}"`, 'cache-control': 'private, no-store' } });
  }
  return json({ error: 'No original was saved for this picture.' }, 404);
}
async function mediaRewatermark({ request, env }) {
  const b = await readJSON(request, 3900000), id = String((b && b.id) || '');
  if (!/^media-[a-f0-9]{12}$/.test(id)) return json({ error: 'Unknown picture' }, 400);
  const row = await env.DB.prepare("SELECT id FROM media WHERE id=? AND kind='image'").bind(id).first();
  if (!row) return json({ error: 'Picture not found' }, 404);
  if (!b64ok(b.data_b64, 'image/jpeg', 1950000)) return json({ error: 'The new picture is not valid or is too large.' }, 400);
  const now = Date.now();
  await env.DB.prepare("UPDATE site_images SET mime='image/jpeg',data_b64=?,updated_at=? WHERE id=?").bind(b.data_b64, now, id).run();
  await env.DB.prepare('UPDATE media SET mime=?,bytes=? WHERE id=?').bind('image/jpeg', Math.floor(b.data_b64.length * 0.75), id).run();
  await audit(env, request, 'media.rewatermark', id, '').catch(() => {});
  return json({ ok: true, id });
}
async function mediaDelete({ request, env }) {
  const b = await readJSON(request, 400), id = String(b.id || '');
  if (!/^(media-[a-f0-9]{12}|pub\/[a-f0-9]{12}\.(mp4|webm|mov))$/.test(id)) return json({ error: 'Unknown file' }, 400);
  const row = await env.DB.prepare('SELECT kind,orig_mode,orig_key FROM media WHERE id=?').bind(id).first();
  if (!row) return json({ error: 'File not found' }, 404);
  const users = (await mediaUsage(env)).filter((u) => u.v.includes(id)).map((u) => u.t);
  if (users.length) return json({ error: 'This file is used by: ' + users.slice(0, 5).join(', ') + '. Replace it there first.', usedBy: users }, 409);
  if (row.kind === 'video') { if (env.R2) await env.R2.delete(id); }
  else {
    await env.DB.prepare('DELETE FROM site_images WHERE id=?').bind(id).run();
    if (row.orig_mode === 'd1') await env.DB.prepare('DELETE FROM site_images WHERE id=?').bind(row.orig_key).run();
    if (row.orig_mode === 'r2' && env.R2) await env.R2.delete(row.orig_key);
  }
  await env.DB.prepare('DELETE FROM media WHERE id=?').bind(id).run();
  await audit(env, request, 'media.delete', id, '');
  return json({ ok: true });
}
async function videoUpload({ request, env }) {
  if (!(await r2Ready(env))) return json({ error: 'Videos need R2 storage. Open the Storage tab, review the costs, and switch it on first.' }, 400);
  const mime = (request.headers.get('content-type') || '').split(';')[0], len = Number(request.headers.get('content-length') || 0);
  const ext = { 'video/mp4': 'mp4', 'video/quicktime': 'mov', 'video/webm': 'webm' }[mime];
  if (!ext) return json({ error: 'Please upload an MP4, MOV or WebM video.' }, 400);
  if (!len) return json({ error: 'The video size is missing. Please try again.' }, 400);
  if (len > 90 * 1024 * 1024) return json({ error: 'The video is over 90 MB. Please make it smaller and try again.' }, 413);
  const key = 'pub/' + rand(6) + '.' + ext;
  await env.R2.put(key, request.body, { httpMetadata: { contentType: mime } });
  await env.DB.prepare('INSERT INTO media(id,kind,mime,orig_mode,orig_key,bytes,label,created_at) VALUES(?,?,?,?,?,?,?,?)').bind(key, 'video', mime, 'na', '', len, clean(new URL(request.url).searchParams.get('name'), 80), Date.now()).run();
  await audit(env, request, 'video.upload', key, Math.round(len / 1048576) + ' MB');
  return json({ ok: true, key, url: '/api/media?key=' + key, bytes: len });
}
async function serveMedia({ request, env }, url) {
  const key = url.searchParams.get('key') || '';
  if (!env.R2 || !/^pub\/[a-f0-9]{12}\.(mp4|webm|mov)$/.test(key)) return json({ error: 'Not found' }, 404);
  const head = await env.R2.head(key); if (!head) return json({ error: 'Not found' }, 404);
  const size = head.size, base = { 'content-type': (head.httpMetadata && head.httpMetadata.contentType) || 'video/mp4', 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' };
  const rg = request.headers.get('range'), isHead = request.method === 'HEAD';
  if (rg) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(rg);
    if (!m || (m[1] === '' && m[2] === '')) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size } });
    let start, end;
    if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; } else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size } });
    const o = isHead ? null : await env.R2.get(key, { range: { offset: start, length: end - start + 1 } });
    return new Response(o ? o.body : null, { status: 206, headers: { ...base, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': String(end - start + 1) } });
  }
  const o = isHead ? null : await env.R2.get(key);
  return new Response(o ? o.body : null, { status: 200, headers: { ...base, 'content-length': String(size) } });
}
async function adminStorage({ request, env }) {
  if (request.method === 'POST') {
    const b = await readJSON(request, 400);
    if (b.action === 'disable') { await setSetting(env, 'r2_settings', { enabled: false, ackAt: 0 }); await audit(env, request, 'storage.disable', '', ''); return json({ ok: true }); }
    if (b.action !== 'enable') return json({ error: 'Unknown action' }, 400);
    if (!env.R2) return json({ error: 'R2 is not connected to your website yet. Follow the setup steps first.' }, 400);
    if (b.acknowledge !== true || b.confirm !== 'I APPROVE') return json({ error: 'Tick the box and type I APPROVE to confirm you have read the costs.' }, 400);
    await setSetting(env, 'r2_settings', { enabled: true, ackAt: Date.now() });
    await audit(env, request, 'storage.enable', '', 'costs acknowledged');
    return json({ ok: true });
  }
  const st = await getSetting(env, 'r2_settings', { enabled: false, ackAt: 0 });
  let usage = null;
  if (env.R2) {
    let objects = 0, bytes = 0, cursor, truncated = false;
    for (let i = 0; i < 5; i++) { const l = await env.R2.list({ limit: 1000, cursor }); l.objects.forEach((o) => { objects++; bytes += o.size; }); if (!l.truncated) break; cursor = l.cursor; if (i === 4) truncated = true; }
    usage = { objects, bytes, truncated };
  }
  return json({ bound: !!env.R2, enabled: !!(env.R2 && st.enabled && st.ackAt > 0), ackAt: st.ackAt || 0, usage, rates: R2_RATES, maxVideoMb: 90 });
}

// ---------- Router ----------
export async function onRequest(ctx) {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const m = request.method;
  try {
    if (path === '/api/health' && m === 'GET') {
      let tables = false;
      if (env.DB) { try { await env.DB.prepare('SELECT 1 FROM orders LIMIT 1').first(); await env.DB.prepare('SELECT 1 FROM conversations LIMIT 1').first(); tables = true; } catch {} }
      const k = String(env.PAYSTACK_SECRET_KEY || '');
      return json({ ok: !!env.DB && tables, database: !!env.DB, tables, paystackKey: k ? (k.startsWith('sk_live_') ? 'live' : k.startsWith('sk_test_') ? 'test' : 'invalid') : 'missing', adminLogin: !!(env.ADMIN_PASSWORD && env.SESSION_SECRET), emailAlerts: !!(env.BREVO_API_KEY && env.ADMIN_EMAIL && env.NOTIFY_FROM) });
    }
    if (!env.DB) return json({ error: 'The database is not connected yet.' }, 503);
    if (m === 'POST' && path !== '/api/webhook' && !(request.headers.get('content-type') || '').includes('application/json')) return json({ error: 'Unsupported request' }, 415);
    if (path === '/api/checkout' && m === 'POST') return await checkout(ctx);
    if (path === '/api/verify' && m === 'GET') return await verify(ctx, url);
    if (path === '/api/webhook' && m === 'POST') return await webhook(ctx);
    if (path === '/api/chat/start' && m === 'POST') return await chatStart(ctx);
    if (path === '/api/chat/send' && m === 'POST') return await chatSend(ctx);
    if (path === '/api/chat/messages' && m === 'GET') return await chatMessages(ctx, url);
    if (path === '/api/catalog' && m === 'GET') return await catalogPublic(ctx);
    if (path === '/api/library' && m === 'GET') return await libraryPublic(ctx);
    if (path === '/api/work' && m === 'GET') return await workPublic(ctx);
    if (path.startsWith('/api/item/') && (m === 'GET' || m === 'HEAD')) { const r = await itemPageRoute(ctx, decodeURIComponent(path.slice(10))); return r || new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | IBJSTUDIO</title><body style="background:#0b0b0b;color:#f2f0eb;font-family:Georgia,serif;padding:2rem"><h1>Page not found</h1><p>We could not find that page. <a style="color:#d8bd8a" href="/p">Browse all products</a> or <a style="color:#d8bd8a" href="/">go to the homepage</a>.</p></body>', { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } }); }
    if (path === '/api/watermark' && m === 'GET') return await watermarkPublic(ctx);
    if (path === '/api/levels' && m === 'GET') return await levelsPublic(ctx);
    if (path === '/api/media' && (m === 'GET' || m === 'HEAD')) return await serveMedia(ctx, url);
    if (path === '/api/reviews' && m === 'GET') return await reviewsPublic(ctx);
    if (path === '/api/review/mine' && m === 'GET') return await reviewMine(ctx);
    if (path === '/api/review' && m === 'POST') return await reviewSave(ctx);
    if (path === '/api/review/remove' && m === 'POST') return await reviewRemoveOwn(ctx);
    if (path === '/api/content' && m === 'GET') return await contentPublic(ctx);
    if (path === '/api/img' && m === 'GET') return await serveImage(ctx, url);
    if (path === '/api/map' && m === 'GET') return await mapPublic(ctx);
    if (path === '/api/stats' && m === 'GET') return await mapStats(ctx);
    if (path === '/api/vault/signature' && m === 'GET') return await vaultSignatureGet(ctx);
    if (path === '/api/vault/signature' && m === 'POST') return await vaultSignatureSave(ctx);
    if (path === '/api/vault/signature-remove' && m === 'POST') return await vaultSignatureRemove(ctx);
    if (path === '/api/marketplace/products' && m === 'GET') return await marketplaceProducts(ctx);
    if (path === '/api/vault/order-login' && m === 'POST') return await vaultOrderLogin(ctx);
    if (path === '/api/vault/profile' && m === 'POST') return await vaultProfile(ctx);
    if (path === '/api/vault/card' && m === 'GET') return await vaultCard(ctx);
    if (path === '/api/vault/request-link' && m === 'POST') return await vaultRequestLink(ctx);
    if (path === '/api/vault/login' && m === 'POST') return await vaultLogin(ctx);
    if (path === '/api/vault/logout' && m === 'POST') return await vaultLogout(ctx);
    if (path === '/api/vault/me' && m === 'GET') return await vaultMe(ctx);
    if (path === '/api/vault/prompt' && m === 'GET') return await vaultPrompt(ctx, url);
    if (path === '/api/vault/book' && m === 'GET') return await vaultBook(ctx, url);
    if (path === '/api/vault/book-pdf' && m === 'GET') return await vaultBookPdf(ctx, url);
    if (path === '/api/admin/login' && m === 'POST') return await adminLogin(ctx);
    if (path.startsWith('/api/admin/')) {
      if (path === '/api/admin/logout' && m === 'POST') return adminLogout();
      if (!(await isAdmin(request, env))) return json({ error: 'Please sign in.' }, 401);
      if (path === '/api/admin/conversations' && m === 'GET') return await adminConversations(ctx, url);
      if (path === '/api/admin/conversation' && m === 'GET') return await adminConversationGet(ctx, url);
      if (path === '/api/admin/conversation' && m === 'POST') return await adminConversationPost(ctx);
      if (path === '/api/admin/prompts' && (m === 'GET' || m === 'POST')) return await adminPrompts(ctx, url);
      if (path === '/api/admin/orders' && m === 'GET') return await adminOrders(ctx);
      if (path === '/api/admin/cards' && (m === 'GET' || m === 'POST')) return await adminCards(ctx);
      if (path === '/api/admin/finance' && m === 'GET') return await adminFinance(ctx, url);
      if (path === '/api/admin/finance-entry' && m === 'POST') return await adminFinanceEntry(ctx);
      if (path === '/api/admin/finance-settings' && (m === 'GET' || m === 'POST')) return await adminFinanceSettings(ctx);
      if (path === '/api/admin/levels' && (m === 'GET' || m === 'POST')) return await adminLevels(ctx);
      if (path === '/api/admin/watermark' && m === 'POST') return await adminWatermark(ctx);
      if (path === '/api/admin/media' && m === 'GET') return await mediaList(ctx);
      if (path === '/api/admin/media' && m === 'POST') return await mediaUpload(ctx);
      if (path === '/api/admin/media-original' && (m === 'GET' || m === 'PUT')) return await mediaOriginal(ctx, url);
      if (path === '/api/admin/media-rewm' && m === 'POST') return await mediaRewatermark(ctx);
      if (path === '/api/admin/media-delete' && m === 'POST') return await mediaDelete(ctx);
      if (path === '/api/admin/video' && m === 'PUT') return await videoUpload(ctx);
      if (path === '/api/admin/storage' && (m === 'GET' || m === 'POST')) return await adminStorage(ctx);
      if (path === '/api/admin/library' && (m === 'GET' || m === 'POST')) return await adminLibrary(ctx);
      if (path === '/api/admin/work' && (m === 'GET' || m === 'POST')) return await adminWork(ctx);
      if (path === '/api/admin/products' && (m === 'GET' || m === 'POST')) return await adminProducts(ctx, url);
      if (path === '/api/admin/product-info' && m === 'GET') return await adminProductInfo(ctx, url);
      if (path === '/api/admin/audit' && m === 'GET') return await adminAudit(ctx, url);
      if (path === '/api/admin/reviews' && (m === 'GET' || m === 'POST')) return await adminReviews(ctx);
      if (path === '/api/admin/content' && (m === 'GET' || m === 'POST')) return await adminContent(ctx);
      if (path === '/api/admin/security' && m === 'GET') return await adminSecurity(ctx);
      if (path === '/api/admin/2fa-start' && m === 'POST') return await admin2faStart(ctx);
      if (path === '/api/admin/2fa-enable' && m === 'POST') return await admin2faEnable(ctx);
      if (path === '/api/admin/2fa-disable' && m === 'POST') return await admin2faDisable(ctx);
      if (path === '/api/admin/backup' && m === 'GET') return await adminBackup(ctx, url);
      if (path === '/api/admin/restore' && m === 'POST') return await adminRestore(ctx);
      if (path === '/api/admin/image' && m === 'POST') return await adminImage(ctx);
      if (path === '/api/admin/map' && (m === 'GET' || m === 'POST')) return await adminMap(ctx);
      if (path === '/api/admin/members' && (m === 'GET' || m === 'POST')) return await adminMembers(ctx);
      if (path === '/api/admin/variants' && (m === 'GET' || m === 'POST')) return await adminVariants(ctx, url);
      if (path === '/api/admin/books' && (m === 'GET' || m === 'POST')) return await adminBooks(ctx);
    }
    return json({ error: 'Not found' }, 404);
  } catch (e) {
    console.error('api error:', e && e.message);
    return json({ error: e && e.status === 413 ? 'Message too large.' : e && e.status === 400 ? 'Invalid request.' : 'Something went wrong. Please try again.' }, (e && e.status) || 500);
  }
}
