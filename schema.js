const Joi = require('joi');

const listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required().messages({
      "string.empty": "Title is required."
    }),

    description: Joi.string().required().messages({
      "string.empty": "Description is required."
    }),

    image: Joi.array().items(Joi.string().uri()).default([
      'https://images.unsplash.com/photo-1554907984-15263bfd63bd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]),

    price: Joi.number().min(0).required().messages({
      "number.base": "Price must be a number.",
      "number.min": "Price cannot be negative.",
      "any.required": "Price is required."
    }),

    location: Joi.string().required(),

    country: Joi.string().required(),

    category: Joi.string().valid(
      "Art Museums",
      "History Museums",
      "Science Museums",
      "Technology & Innovation Museums",
      "Biographical Museums",
      "War & Military Museums",
      "Fashion & Textile Museums",
      "Aviation & Aerospace Museums"
    ).required().messages({
      "any.only": "Category must be one of the predefined types.",
      "any.required": "Category is required."
    }),

    geometry: Joi.object({
      type: Joi.string().valid('Point').required(),
      coordinates: Joi.array().length(2).items(
        Joi.number().required()
      ).required()
    }).required(),

    opening: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required().messages({
      "string.pattern.base": "Opening time must be in HH:MM format."
    }),

    closing: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required().messages({
      "string.pattern.base": "Closing time must be in HH:MM format."
    })
  }).required()
});

const reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required(),
  }).required()
});

module.exports = { listingSchema, reviewSchema };
