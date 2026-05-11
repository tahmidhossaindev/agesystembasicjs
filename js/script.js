let age = 17;

// Infant → 2 months–1 year
// Toddler → 1–3 years
// Preschooler → 3–5 years
// Child / Kid → 6–12 years
// Teenager / Adolescent → 13–17 years
// Young Adult → 18–24 years
// Adult → 25–39 years
// Middle-Aged Adult → 40–59 years
// Senior / Older Adult → 60+ years


if (age >= 1 && age <= 3) {
    console.log("Toddler");

}

else if (age >= 3 && age <= 5) {
    console.log("Preschooler");

}
else if (age >= 6 && age <= 12) {
    console.log("Child/Kid");

}
else if (age >= 13 && age <= 17) {
    console.log("Teenager");

}
else if (age >= 18 && age <= 24) {
    console.log("Young Adult");

}
else if (age >= 25 && age <= 39) {
    console.log("Adult");

}
else if (age >= 40 && age <= 59) {
    console.log("Middle Aged Adult");

}
else if (age >= 60) {
    console.log("Older Adult");

}

else {
    console.log("none");

}