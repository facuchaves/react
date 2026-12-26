import React from 'react';
import {Route} from 'wouter';
import EntityPage from './pages/EntityPage';
import EditEntityPage from './pages/EditEntityPage';
import PatchEntityPage from './pages/PatchEntityPage';
import EntitiesPage from './pages/EntitiesPage';
import constants from './constants/router.constants';

const Router = () => (
  <>
    <Route component={EntitiesPage} path={constants.router.entities} />
    <Route path={constants.router.entity_edit}>
      {(params) => <EditEntityPage id={params.id} />}
    </Route>
    <Route path={constants.router.entity_patch}>
      {(params) => <PatchEntityPage id={params.id} />}
    </Route>
    <Route path={constants.router.entity}>
      {(params) => <EntityPage id={params.id} />}
    </Route>
  </>
);

export default Router;
