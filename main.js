// Prefix tree
class Trie {
    constructor(){ this.root={}; }

    insert(w){
        let node=this.root;
        for(let c of w)
            node=node[c] ||= {};
        node.end=true;
    }

    search(w){
        let node=this.root;
        for(let c of w){
            if(!node[c]) return false;
            node=node[c];
        }
        return !!node.end;
    }
}
// Subsetlar
function subsets(nums) {
    let res=[];
    function dfs(i,cur){
        res.push([...cur]);
        for(let j=i;j<nums.length;j++){
            cur.push(nums[j]);
            dfs(j+1,cur);
            cur.pop();
        }
    }
    dfs(0,[]);
    return res;
}
