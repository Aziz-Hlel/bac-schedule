import { route } from '@/openapi/routeBuilder';
import { API_TAGS } from '@bac/contracts2/constants/api-tags';
import { createSchoolReqSchema } from '@bac/contracts2/schemas/school/create-school.req';
import { schoolIdParamSchema } from '@bac/contracts2/schemas/school/get-school-params.req';
import { schoolQueryParams } from '@bac/contracts2/schemas/school/get-schools-query-params.req';
import { listSchoolResSchema } from '@bac/contracts2/schemas/school/list-school.res';
import { schoolResSchema } from '@bac/contracts2/schemas/school/school.res';
import { updateSchoolReqSchema } from '@bac/contracts2/schemas/school/update-school.req';
import allAdminRoles from '@bac/contracts2/utils/roles/all-admin-roles';
import { UserRole } from '@bac/db2/prisma';
import express from 'express';
import z from 'zod';
import { schoolService } from './school.service';

const schoolRouter = express.Router();

// GET /api/schools
route()
  .router(schoolRouter)
  .method('get')
  .path('/')
  .openapiPath('/api/schools')
  .operationId('listSchools')
  .summary('List schools')
  .description('Super admin only: get a paginated list of schools. `search` matches the name or the public ID.')
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      query: schoolQueryParams.schema,
    },
    responseType: 'paginated',
    response: listSchoolResSchema,

    controller: async (req, res) => {
      const { data, pagination } = await schoolService.listAll(req.query);

      res.json({
        message: 'Schools fetched successfully',
        data,
        pagination,
      });
    },
  });

// POST /api/schools
route()
  .router(schoolRouter)
  .method('post')
  .path('/')
  .openapiPath('/api/schools')
  .operationId('createSchool')
  .summary('Create school')
  .description('Create the school of the current user. Fails if they already have one.')
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: [UserRole.ADMIN],
    validate: {
      body: createSchoolReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await schoolService.create(req.user.id, req.body);

      res.status(201).json({
        message: 'School created successfully',
        data,
      });
    },
  });

// GET /api/schools/me
route()
  .router(schoolRouter)
  .method('get')
  .path('/me')
  .openapiPath('/api/schools/me')
  .operationId('getMySchool')
  .summary('Get my school')
  .description('Retrieve the school owned by the current user. Returns 404 if they have not created one yet.')
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: [],
    validate: {},
    response: schoolResSchema,

    controller: async (req, res) => {
      const data = await schoolService.getMine(req.user.id);

      res.json({
        message: 'School fetched successfully',
        data,
      });
    },
  });

// GET /api/schools/:id
route()
  .router(schoolRouter)
  .method('get')
  .path('/:id')
  .openapiPath('/api/schools/{id}')
  .operationId('getSchoolById')
  .summary('Get school by ID')
  .description('Retrieve a school by ID. Admins can only access their own school, super admins can access any.')
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: [],
    validate: {
      params: schoolIdParamSchema,
    },
    response: schoolResSchema,

    controller: async (req, res) => {
      const data = await schoolService.getById(req.params.id, req.user);

      res.json({
        message: 'School fetched successfully',
        data,
      });
    },
  });

// PUT /api/schools/:id
route()
  .router(schoolRouter)
  .method('put')
  .path('/:id')
  .openapiPath('/api/schools/{id}')
  .operationId('updateSchool')
  .summary('Update school')
  .description('Update a school by ID. Admins can only update their own school, super admins can update any.')
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: allAdminRoles,
    validate: {
      params: schoolIdParamSchema,
      body: updateSchoolReqSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await schoolService.update(req.params.id, req.user, req.body);

      res.json({
        message: 'School updated successfully',
        data,
      });
    },
  });

// DELETE /api/schools/:id
route()
  .router(schoolRouter)
  .method('delete')
  .path('/:id')
  .openapiPath('/api/schools/{id}')
  .operationId('deleteSchool')
  .summary('Delete school')
  .description(
    'Super admin only: delete a school by ID, with its classrooms, exam sessions and teachers. The owner account is kept.',
  )
  .tags(API_TAGS.SCHOOLS)
  .define({
    auth: true,
    userRoles: [UserRole.SUPER_ADMIN],
    validate: {
      params: schoolIdParamSchema,
    },
    response: z.null(),

    controller: async (req, res) => {
      const data = await schoolService.delete(req.params.id);

      res.status(204).json({
        message: 'School deleted successfully',
        data,
      });
    },
  });

export default schoolRouter;
