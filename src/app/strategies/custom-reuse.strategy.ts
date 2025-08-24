import {
  ActivatedRouteSnapshot,
  DetachedRouteHandle,
  RouteReuseStrategy
} from "@angular/router";

interface StoredRoute {
  route: ActivatedRouteSnapshot;
  handle: DetachedRouteHandle;
}

// Helper function to compare objects (for params and queryParams)
function compareObjects(a: any, b: any): boolean {
  return Object.keys(a).every(prop => 
    b.hasOwnProperty(prop) &&
    (typeof a[prop] === typeof b[prop]) &&
    (
      (typeof a[prop] === "object" && compareObjects(a[prop], b[prop])) ||
      (typeof a[prop] === "function" && a[prop].toString() === b[prop].toString()) ||
      a[prop] == b[prop]
    )
  );
}

// Returns the full path of a route, as a string
function getFullPath(route: ActivatedRouteSnapshot): string {
  const path = route.pathFromRoot
    .map(v => v.url.map(segment => segment.toString()).join("/"))
    .join("/")
    .trim()
    .replace(/\/$/, ""); // Remove trailing slash
  
  // Include query parameters in the key to distinguish between different map IDs
  const queryParams = route.queryParams;
  if (Object.keys(queryParams).length > 0) {
    const queryString = Object.entries(queryParams)
      .map(([key, value]) => `${key}=${value}`)
      .sort()
      .join('&');
    return `${path}?${queryString}`;
  }
  
  return path;
}

export class CustomReuseStrategy implements RouteReuseStrategy {
  storedRoutes: Record<string, StoredRoute | null> = {};

  // Should we store the route? Defaults to false.
  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return !!route.data['storeRoute'];
  }

  // Store the route
  store(
    route: ActivatedRouteSnapshot,
    handle: DetachedRouteHandle
  ): void {
    const key = getFullPath(route);
    this.storedRoutes[key] = { route, handle };
    console.log(`Stored route: ${key}`);
  }

  // Should we retrieve a route from the store?
  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    const key = getFullPath(route);
    const isStored = !!route.routeConfig && !!this.storedRoutes[key];

    if (isStored) {
      console.log(`Should attach route ${key}: true (exact match found)`);
      return true;
    }
    return false;
  }

  // Retrieve from the store (it only needs the handle)
  retrieve(route: ActivatedRouteSnapshot) {
    const key = getFullPath(route);
    if (!route.routeConfig || !this.storedRoutes[key]) return null;
    console.log(`Retrieved route ${key}`);
    return this.storedRoutes[key]!.handle;
  }

  // Should the route be reused?
  shouldReuseRoute(
    previous: ActivatedRouteSnapshot,
    next: ActivatedRouteSnapshot
  ): boolean {
    // If the route config is different, don't reuse
    if (previous.routeConfig !== next.routeConfig) {
      return false;
    }
    
    // If the route has storeRoute data, we need to check query parameters
    if (next.data['storeRoute']) {
      // Compare query parameters - if they're different, don't reuse
      const prevQueryParams = previous.queryParams;
      const nextQueryParams = next.queryParams;
      
      // If query parameters are different, return false to force retrieval from store
      if (!compareObjects(prevQueryParams, nextQueryParams)) {
        console.log('Query params changed, not reusing route');
        return false;
      }
    }
    
    const shouldReuse = !next.data['noReuse'];
    return shouldReuse;
  }

  // Destroys the components of all stored routes
  clearAllRoutes() {
    for (const key in this.storedRoutes) {
      if (this.storedRoutes[key]?.handle) {
        this.destroyComponent(this.storedRoutes[key]!.handle);
      }
    }
    this.storedRoutes = {};
  }

  // Destroys the component of a particular route
  clearRoute(fullPath: string) {
    if (this.storedRoutes[fullPath]?.handle) {
      this.destroyComponent(this.storedRoutes[fullPath]!.handle);
      this.storedRoutes[fullPath] = null;
    }
  }

  // Manually destroy a particular component
  private destroyComponent(handle: DetachedRouteHandle): void {
    const componentRef: any = (handle as any).componentRef;
    if (componentRef) {
      componentRef.destroy();
    }
  }
}
