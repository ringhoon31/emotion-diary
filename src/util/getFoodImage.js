import korea from './../assets/kor-food.jpg'
import china from './../assets/chi-food.jpg'
import japan from './../assets/jpn-food.jpg'
import america from './../assets/ame-food.jpg'
import dessert from './../assets/dessert.jpg'


export const getFoodImage = (foodId) => {
    switch (foodId) {
        case 1: return korea;
        case 2: return china;
        case 3: return japan;
        case 4: return america;
        case 5: return dessert;
        default:return null
    }
}