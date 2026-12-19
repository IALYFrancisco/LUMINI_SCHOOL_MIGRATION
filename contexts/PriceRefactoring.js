export function FormatCoursePrice(price){
    return new Intl.NumberFormat("fr-FR").format(price)
}