import commonsResource from './commons.resource';
import entityResource from './entity.resource';
import footerResource from './footer.resource';
import dashboardResource from './dashboard.resource';

const resources = {
  en: {
    translation: {
      ...commonsResource.en.translation,
      ...entityResource.en.translation,
      ...footerResource.en.translation,
      ...dashboardResource.en.translation,
    },
  },
  es: {
    translation: {
      ...commonsResource.es.translation,
      ...entityResource.es.translation,
      ...footerResource.es.translation,
      ...dashboardResource.es.translation,
    },
  },
};

export default resources;
