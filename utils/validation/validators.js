export const isEmpty = (value) => {

    return value === undefined ||

           value === null ||

           value.toString().trim() === "";

};

export const normalizeEmail = (email) => {

    return email
        .trim()
        .toLowerCase();

};