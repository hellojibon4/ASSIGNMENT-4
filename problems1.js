function totalFine(fare) {
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }
    const surcharge = fare * 0.2;
    const serviceCharge = 30;
    return fare + surcharge + serviceCharge;
}
