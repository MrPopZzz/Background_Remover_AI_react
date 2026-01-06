import logo from './logo.png';
import video_banner from './home_page_banner.mp4';
import people from './people.png';
import people_org from './people-org.png';
import credits from './dollar.png';

export const assets = {
    logo,
    video_banner,
    people,
    people_org,
    credits
}

export const steps = [
    {
        step: "Step 1",
        title: "Select an image",
        desciption: `First, choose the image you want to remove background from by clicking on "Start from a photo". Your image format can be PNG or JPG. We support all image dimensions.`
    },
    {
        step: "Step 2",
        title: "Lets remove the background using AI",
        desciption: `Our tool automatically removes the background from your image. Next, you can choose a background color. Our most popular options are white and transparent background, but you can pick any color you want.`
    },
    {
        step: "Step 3",
        title: "Download your image",
        desciption: `After selecting a new background color, download your photo and you're done! You can also save your picture in the Photoroom App by creating an account.`
    },
]

export const categories = ["People", "Products", "Animals", "Cars", "Graphics"];

export const plans = [
    {
        id: "Basic",
        name: "Basic Package",
        price: 499,
        credits: "200 Credits",
        description: "Best for personal use",
        popular: false
    },
    {
        id: "Premium",
        name: "Premium Package",
        price: 899,
        credits: "450 Credits",
        description: "Best for business use",
        popular: true
    },
    {
        id: "Ultimate",
        name: "Ultimate Package",
        price: 1699,
        credits: "1000 Credits",
        description: "Best for enterprise use",
        popular: false
    }
]

export const testimonials = [
    {
        id: 1,
        quote: "We are impressed by the AI and think its the best choice on the market.",
        author: "Rohan Srivastav",
        handle: "@_webarchitect_"
    },
    {
        id: 2,
        quote: "bgremoval.ai is leaps and bounds ahead of the competition. A thousand times better. It simplified the whole process.",
        author: "Anupam Das",
        handle: "@techlead_anupam"
    },
    {
        id: 3,
        quote: "We were impressed by its ability to account for pesky, feathery hair without making an image look jagged and amateurish.",
        author: "Sanjana Reddy",
        handle: "@coding_newbie"
    }
]

export const footer_constants = [
    {
        url: "https://facebook.com",
        logo: "https://img.icons8.com/fluent/30/000000/facebook-new.png"
    },
    {
        url: "https://linkedin.com",
        logo: "https://img.icons8.com/fluent/30/000000/linkedin-2.png"
    },
    {
        url: "https://instagram.com",
        logo: "https://img.icons8.com/fluent/30/000000/instagram-new.png"
    },
    {
        url: "https://twitter.com",
        logo: "https://img.icons8.com/fluent/30/000000/twitter.png"
    },
]