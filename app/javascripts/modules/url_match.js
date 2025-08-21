var urlMatch = {

  LOTUS_ROUTE: /^https?:\/\/(.*).zendesk.com\/agent\/(?!chat|voice)\#?\/?(.*)$/,
  TICKET_ROUTE: /^https?:\/\/(.*).zendesk.com\/(?:agent\/tickets|tickets|twickets|requests|hc\/requests)\#?\/?(.*)$/,
  RESTRICTED_ROUTE: /^https?:\/\/(.*).zendesk.com\/(agent\/(chat|talk|admin\/voice)\/?(.*)|tickets\/\d*\/print)/,

  extractMatches: function(url, urlDetection) {
    if (this._checkForRestrictedMatches(url)) {
      return null;
    }

    const ticketUrlMatches = this._getTicketUrlMatches(url);
    if (ticketUrlMatches) {
      return ticketUrlMatches;
    }

    if (urlDetection === 'allUrls') {
      return this._getLotusUrlMatches(url);
    }

    return null;
  },

  _getLotusUrlMatches: function(navUrl) {
    const match = navUrl.match(this.LOTUS_ROUTE);
    return match ? this._getRouteDetails(match, '/') : null;
  },

  _getTicketUrlMatches: function(navUrl) {
    const match = navUrl.match(this.TICKET_ROUTE);
    return match ? this._getRouteDetails(match, '/tickets/') : null;
  },

  _getRouteDetails: function(matchedUrl, pathPrefix) {
    return {
      subdomain: matchedUrl[1],
      path: pathPrefix + matchedUrl[2].replace('#/', '')
    };
  },

  _checkForRestrictedMatches: function(navUrl) {
    return this.RESTRICTED_ROUTE.test(navUrl);
  }

};

module.exports = urlMatch;
