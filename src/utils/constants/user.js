const LoginTypes = Object.freeze({
  EMAIL: 'email',
  FACEBOOK: 'facebook',
  GOOGLE: 'google',
});

const LoginTypesArray = Object.values(LoginTypes);

const UserTypes = Object.freeze({
  APP: 'App',
  WALKING: 'Walking',
});

const UserTypesArray = Object.values(UserTypes);

const StatusTypes = Object.freeze({
  ACTIVE: 'Active',
  DELETED: 'Deleted',
});

const StatusTypesArray = Object.values(StatusTypes);

const OrderByTypes = Object.freeze({
  USER: 'User',
  AGENT: 'Agent',
});

const OrderByTypesArray = Object.values(OrderByTypes);

module.exports = {
  LoginTypes,
  LoginTypesArray,
  UserTypes,
  UserTypesArray,
  StatusTypes,
  StatusTypesArray,
  OrderByTypes,
  OrderByTypesArray,
};
