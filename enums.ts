enum LoadingState  {
      beforeLoad,
      loading,
      afterLoad
}

const isLoading = (state : LoadingState) => state===LoadingState.loading;


function diceRoll(times : number){
        
    
        for(let i =0;i<times ; i++){
             console.log(Math.floor(Math.random()*5)+1);
        }
}


diceRoll(50);
