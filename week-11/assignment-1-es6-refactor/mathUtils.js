export const calculateAverageAge = (users) => {
    if (users.length === 0) return 0;
    const totalAge = users.reduce((acc, { age }) => acc + age, 0);
    return totalAge / users.length;
};

export const getActiveUserNames = (users) => {
    return users
        .filter(({ active }) => active)
        .map(({ name }) => name);
};
