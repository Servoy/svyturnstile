angular.module('svyturnstile', ['servoy']).directive('svyturnstile', function() {
		return {
			restrict: 'E',
			scope: {
				model: '=svyModel',
				handlers: "=svyHandlers",
				api: "=svyApi",
				servoyApi: '=svyServoyapi'
			},
			controller: function() {
				
			},
			templateUrl: 'svyturnstile/turnstile/turnstile.html'
		};
	})