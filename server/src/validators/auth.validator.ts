import Joi from "joi";

const userValidatorSchema = Joi.object({
  firstName: Joi.string().trim().required(),
  lastName: Joi.string().trim().required(),
  email: Joi.string().email().trim().required(),
  password: Joi.string().trim().required(),
  confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
  role: Joi.string(),
});

export default userValidatorSchema;
