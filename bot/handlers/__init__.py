from . import admin, catalog, common, faq, lead

routers = (common.router, catalog.router, faq.router, lead.router, admin.router)
